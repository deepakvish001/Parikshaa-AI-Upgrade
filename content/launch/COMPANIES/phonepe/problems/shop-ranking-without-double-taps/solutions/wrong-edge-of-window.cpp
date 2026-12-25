#include <bits/stdc++.h>
using namespace std;

// Return {shop, total, customers} rows in rank order, at most k of them.
vector<array<long long, 3>> shopRanking(int k, int w, const vector<int>& time, const vector<int>& payer, const vector<int>& shop, const vector<int>& amount) {
    map<array<int, 3>, int> last;
    map<int, long long> total;
    map<int, set<int>> people;
    for (size_t i = 0; i < time.size(); i++) {
        array<int, 3> key = {payer[i], shop[i], amount[i]};
        auto it = last.find(key);
        if (it == last.end() || time[i] - it->second >= w) {
            last[key] = time[i];
            total[shop[i]] += amount[i];  // viz: count
            people[shop[i]].insert(payer[i]);
        }
    }
    vector<array<long long, 3>> rows;
    for (auto& e : total) rows.push_back({e.first, e.second, (long long)people[e.first].size()});
    sort(rows.begin(), rows.end(), [](const array<long long, 3>& a, const array<long long, 3>& b) {
        if (a[1] != b[1]) return a[1] > b[1];
        if (a[2] != b[2]) return a[2] > b[2];
        return a[0] < b[0];
    });
    if ((int)rows.size() > k) rows.resize(k);
    return rows;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, w;
    cin >> n >> k >> w;
    vector<int> time(n), payer(n), shop(n), amount(n);
    for (int i = 0; i < n; i++) cin >> time[i] >> payer[i] >> shop[i] >> amount[i];
    for (auto& r : shopRanking(k, w, time, payer, shop, amount)) cout << r[0] << ' ' << r[1] << ' ' << r[2] << '\n';
    return 0;
}
