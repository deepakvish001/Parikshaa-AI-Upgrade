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

// Write standings, ranks, housePoints and between here.
void standings(vector<Runner>& r) {}
vector<int> ranks(const vector<Runner>& r) { return {}; }
vector<long long> housePoints(const vector<Runner>& r, const vector<int>& rank, int m, int top) { return vector<long long>(m, 0); }
int between(const vector<Runner>& r, int finishers, int low, int high) { return 0; }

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
