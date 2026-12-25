#include <bits/stdc++.h>
using namespace std;

// d[i], c[i], w[i] belong to lot i; rules holds (u, v) with u before v. Return the smallest worst fine.
long long leastWorstFine(const vector<int>& d, const vector<int>& c, const vector<int>& w, vector<pair<int, int>> rules) {
    int n = d.size();
    sort(rules.rbegin(), rules.rend());
    long long total = 0;
    int heaviest = 0;
    for (int i = 0; i < n; i++) {
        total += d[i];
        heaviest = max(heaviest, w[i]);
    }
    long long low = 0, high = min(heaviest * total, 1000000000LL);
    vector<pair<long long, int>> order(n);
    vector<long long> due(n);
    while (low < high) {
        long long mid = (low + high) / 2;
        for (int i = 0; i < n; i++) due[i] = c[i] + mid / w[i];
        for (auto [u, v] : rules) due[u] = min(due[u], due[v] - d[v]);
        for (int i = 0; i < n; i++) order[i] = {due[i], i};
        sort(order.begin(), order.end());
        long long clock = 0;
        bool fits = true;
        for (auto [limit, i] : order) {
            clock += d[i];
            if (clock > limit) {
                fits = false;
                break;
            }
        }
        if (fits) high = mid;  // viz: probe
        else low = mid + 1;
    }
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> d(n), c(n), w(n);
    for (int& x : d) cin >> x;
    for (int& x : c) cin >> x;
    for (int& x : w) cin >> x;
    vector<pair<int, int>> rules(m);
    for (auto& r : rules) {
        cin >> r.first >> r.second;
        r.first--;
        r.second--;
    }
    cout << leastWorstFine(d, c, w, rules) << '\n';
    return 0;
}
