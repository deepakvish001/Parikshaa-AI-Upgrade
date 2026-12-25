#include <bits/stdc++.h>
using namespace std;

// The car at station i (0-indexed) stops every s[i] stations, at most m[i] times. Return the trips to n - 1.
int countTrips(int n, const vector<int>& s, const vector<int>& m) {
    const int MOD = 1000000007;
    const int LIMIT = 80;
    vector<vector<int>> diff(LIMIT + 1, vector<int>(n, 0));
    vector<int> direct(n, 0), ways(n, 0);
    for (int i = 0; i < n; i++) {
        long long total = direct[i] + (i == 0);
        for (int step = 1; step <= LIMIT; step++) {
            if (step <= i) diff[step][i] = (diff[step][i] + diff[step][i - step]) % MOD;
            total += diff[step][i];
        }
        ways[i] = total % MOD;  // viz: here
        if (i == n - 1) break;
        int step = s[i];
        int last = min(m[i], (n - 1 - i) / step);
        if (last == 0) continue;
        if (step <= LIMIT) {
            diff[step][i + step] = (diff[step][i + step] + ways[i]) % MOD;
            long long end = i + (long long)(last + 1) * step;
            if (end < n) diff[step][end] = (diff[step][end] - ways[i] + MOD) % MOD;
        } else {
            for (int t = 1; t <= last; t++) {
                int at = i + t * step;
                direct[at] = (direct[at] + ways[i]) % MOD;
            }
        }
    }
    return ways[n - 1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> s(n - 1), m(n - 1);
    for (int i = 0; i < n - 1; i++) cin >> s[i] >> m[i];
    cout << countTrips(n, s, m) << '\n';
    return 0;
}
