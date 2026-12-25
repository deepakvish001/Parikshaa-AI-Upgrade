#include <bits/stdc++.h>
using namespace std;

int maxServed(const vector<int>& w, const vector<int>& p, const vector<int>& need, const vector<int>& money) {
    int n = w.size(), m = need.size();
    vector<pair<int, int>> crates(n), buyers(m);
    for (int i = 0; i < n; i++) crates[i] = {w[i], p[i]};
    for (int j = 0; j < m; j++) buyers[j] = {need[j], money[j]};
    sort(crates.rbegin(), crates.rend());
    sort(buyers.rbegin(), buyers.rend());
    multiset<int> store;
    int added = 0, served = 0;
    for (auto [least, cash] : buyers) {
        while (added < n && crates[added].first >= least) {
            store.insert(crates[added].second);  // viz: add
            added++;
        }
        auto it = store.upper_bound(cash);
        if (it == store.begin()) continue;
        store.erase(store.begin());
        served++;  // viz: give
    }
    return served;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> w(n), p(n), need(m), money(m);
    for (int i = 0; i < n; i++) cin >> w[i] >> p[i];
    for (int j = 0; j < m; j++) cin >> need[j] >> money[j];
    cout << maxServed(w, p, need, money) << '\n';
    return 0;
}
