#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Runner {
    string name;
    int time;
    int house;
    bool out;
};

void standings(vector<Runner>& r) {
    auto mid = stable_partition(r.begin(), r.end(), [](const Runner& a) { return !a.out; });
    stable_sort(r.begin(), mid, [](const Runner& a, const Runner& b) {
        return a.time != b.time ? a.time < b.time : a.name < b.name;
    });
}

vector<int> ranks(const vector<Runner>& r) {
    vector<int> rank;
    for (size_t i = 0; i < r.size() && !r[i].out; i++) {
        if (i > 0 && r[i].time == r[i - 1].time) rank.push_back(rank.back());
        else rank.push_back(static_cast<int>(i) + 1);
    }
    return rank;
}

vector<long long> housePoints(const vector<Runner>& r, const vector<int>& rank, int m, int top) {
    vector<long long> points(m, 0);
    for (size_t i = 0; i < rank.size(); i++) {
        points[r[i].house - 1] += max(0, top - rank[i] + 1);
    }
    return points;
}

int between(const vector<Runner>& r, int finishers, int low, int high) {
    auto end = r.begin() + finishers;
    auto from = lower_bound(r.begin(), end, low, [](const Runner& a, int t) { return a.time < t; });
    auto to = upper_bound(r.begin(), end, high, [](int t, const Runner& a) { return t < a.time; });
    return static_cast<int>(to - from);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q, m, top;
    cin >> n >> q >> m >> top;
    vector<Runner> r(n);
    for (Runner& a : r) cin >> a.name >> a.time >> a.house >> a.out;
    standings(r);
    vector<int> rank = ranks(r);
    int finishers = static_cast<int>(rank.size());
    for (int i = 0; i < n; i++) {
        if (i < finishers) cout << rank[i];
        else cout << "DQ";
        cout << ' ' << r[i].name << '\n';
    }
    cout << "houses";
    for (long long p : housePoints(r, rank, m, top)) cout << ' ' << p;
    cout << '\n';
    while (q--) {
        int low, high;
        cin >> low >> high;
        cout << between(r, finishers, low, high) << '\n';
    }
    return 0;
}
