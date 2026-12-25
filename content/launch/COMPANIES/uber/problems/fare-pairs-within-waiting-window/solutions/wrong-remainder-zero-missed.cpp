#include <bits/stdc++.h>
using namespace std;

// Return the number of pairs that can share a bill.
long long countPairs(const vector<int>& t, const vector<int>& f, int m, int w) {
    int n = t.size();
    vector<pair<int, int>> rides(n);
    for (int i = 0; i < n; i++) rides[i] = {t[i], f[i]};
    sort(rides.begin(), rides.end());
    vector<int> seen(m, 0);
    int left = 0;
    long long total = 0;
    for (auto [minute, fare] : rides) {
        while (rides[left].first < minute - w) {
            seen[rides[left].second % m]--;
            left++;
        }
        int need = m - fare % m;
        if (need < m) total += seen[need];  // viz: match
        seen[fare % m]++;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, w;
    cin >> n >> m >> w;
    vector<int> t(n), f(n);
    for (int& x : t) cin >> x;
    for (int& x : f) cin >> x;
    cout << countPairs(t, f, m, w) << '\n';
    return 0;
}
