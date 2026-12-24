#include <bits/stdc++.h>
using namespace std;

// returns {smallest rent, first position}, or {-1, 0}
pair<long long, int> cheapestStretch(const string& s, const string& t, const vector<int>& cost) {
    int n = s.size(), m = t.size();
    vector<int> start(m + 1, -1);
    vector<long long> before(n + 1, 0);
    for (int i = 0; i < n; i++) before[i + 1] = before[i] + cost[i];
    long long best = -1;
    int first = 0;
    for (int i = 0; i < n; i++) {
        start[0] = i;
        for (int j = m; j >= 1; j--)
            if (t[j - 1] == s[i]) start[j] = start[j - 1];
        if (s[i] == t[m - 1] && start[m] >= 0) {
            long long rent = before[i + 1] - before[start[m]];
            if (best < 0 || rent <= best) {
                best = rent;
                first = start[m] + 1;
            }
        }
        int latest = start[m];  // viz: stall
        (void)latest;
    }
    return {best, first};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s, t;
    cin >> s >> t;
    vector<int> cost(s.size());
    for (int& x : cost) cin >> x;
    auto [rent, first] = cheapestStretch(s, t, cost);
    cout << rent << ' ' << first << '\n';
    return 0;
}
