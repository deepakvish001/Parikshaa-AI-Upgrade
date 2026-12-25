#include <bits/stdc++.h>
using namespace std;

typedef vector<vector<long long>> Grid;
const long long MOD = 1000000007;

static Grid times(const Grid& x, const Grid& y) {
    int rows = x.size(), mid = y.size(), cols = y[0].size();
    Grid z(rows, vector<long long>(cols, 0));
    for (int i = 0; i < rows; i++)
        for (int k = 0; k < mid; k++) {
            if (!x[i][k]) continue;
            for (int j = 0; j < cols; j++) z[i][j] = (z[i][j] + x[i][k] * y[k][j]) % MOD;
        }
    return z;
}
// lanes holds (a, b) pairs, islands are 1..n. Return the count modulo 10^9 + 7.
long long countCruises(int n, int m, int s, int t, long long k, const vector<pair<int, int>>& lanes) {
    Grid table(n, vector<long long>(n, 0));
    for (auto& lane : lanes) table[lane.first - 1][lane.second - 1] = table[lane.second - 1][lane.first - 1] = 1;
    s--, t--;
    vector<long long> degree(n, 0);
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) degree[i] += table[i][j];
    if (k == 0) return s == t;
    if (k == 1) return table[s][t];
    Grid state(2 * n, vector<long long>(1, 0));
    for (int i = 0; i < n; i++) {
        long long value = 0;
        for (int j = 0; j < n; j++) value += table[i][j] * table[j][t];
        if (i == t) value -= degree[t];
        state[i][0] = value % MOD;
        state[n + i][0] = table[i][t];
    }
    if (k == 2) return state[s][0];
    Grid step(2 * n, vector<long long>(2 * n, 0));
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) step[i][j] = table[i][j];
        step[i][n + i] = (1 - degree[i] + MOD) % MOD;
        step[n + i][i] = 1;
    }
    for (long long left = k - 2; left > 0;) {
        if (left & 1) state = times(step, state);
        left >>= 1;  // viz: bit
        if (left) step = times(step, step);
    }
    return state[s][0];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, s, t;
    long long k;
    cin >> n >> m >> s >> t >> k;
    vector<pair<int, int>> lanes(m);
    for (auto& lane : lanes) cin >> lane.first >> lane.second;
    cout << countCruises(n, m, s, t, k, lanes) << '\n';
    return 0;
}
