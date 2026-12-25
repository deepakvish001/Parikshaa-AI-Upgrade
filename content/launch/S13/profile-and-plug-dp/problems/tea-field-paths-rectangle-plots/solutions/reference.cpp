#include <bits/stdc++.h>
using namespace std;

using ll = long long;

// Return the largest total value of the built pieces.
ll bestPaths(int n, int m, const vector<vector<ll>>& side, const vector<vector<ll>>& below) {
    int size = 1 << (m - 1);
    vector<ll> noLeft(size, 0), left(size);
    for (int mask = 0; mask < size; mask++)
        for (int j = 0; j < m - 1; j++)
            if (mask >> j & 1) noLeft[mask] += side[0][j];
    for (int i = 1; i < n; i++) {
        for (int mask = 0; mask < size; mask++) left[mask] = noLeft[mask] + below[i - 1][0];
        for (int j = 0; j < m - 1; j++) {
            ll down = side[i][j], right = below[i - 1][j + 1];  // viz: corner
            int bit = 1 << j;
            for (int a = 0; a < size; a++) {
                if (a & bit) continue;
                int b = a | bit;
                ll y = noLeft[b], p = left[a], q = left[b];
                noLeft[b] = max(y, q) + down;
                left[b] = max(max(y, q), p) + down + right;
                left[a] = max(p, q) + right;
            }
        }
        for (int mask = 0; mask < size; mask++) noLeft[mask] = max(noLeft[mask], left[mask]);
    }
    return *max_element(noLeft.begin(), noLeft.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<ll>> side(n, vector<ll>(m - 1)), below(n - 1, vector<ll>(m));
    for (auto& row : side)
        for (auto& x : row) cin >> x;
    for (auto& row : below)
        for (auto& x : row) cin >> x;
    cout << bestPaths(n, m, side, below) << '\n';
    return 0;
}
