#include <bits/stdc++.h>
using namespace std;

int maxServed(const vector<int>& w, const vector<int>& p, const vector<int>& need, const vector<int>& money) {
    int n = w.size(), m = need.size();
    vector<pair<int, int>> crates(n), buyers(m);
    for (int i = 0; i < n; i++) crates[i] = {w[i], p[i]};
    for (int j = 0; j < m; j++) buyers[j] = {need[j], money[j]};
    sort(crates.rbegin(), crates.rend());
    sort(buyers.begin(), buyers.end());
    vector<char> used(n, 0);
    int served = 0, added = 0;
    for (auto [least, cash] : buyers) {
        for (int i = added; i < min(n, added + 60); i++) {
            if (!used[i] && crates[i].first >= least && crates[i].second <= cash) {
                used[i] = 1;
                served++;
                break;
            }
        }
        while (added < n && used[added]) added++;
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
