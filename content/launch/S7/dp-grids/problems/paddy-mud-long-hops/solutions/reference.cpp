#include <bits/stdc++.h>
using namespace std;

// farm[i] is row i: '.' dry, '#' muddy. Return the number of ways modulo 10^9+7.
int countRoutes(const vector<string>& farm, int jump) {
    const long long mod = 1000000007;
    int n = farm.size(), m = farm[0].size();
    vector<vector<int>> ways(n, vector<int>(m, 0));
    vector<long long> down(m, 0);
    for (int i = 0; i < n; i++) {
        long long side = 0;
        for (int j = 0; j < m; j++) {
            if (j > jump) side -= ways[i][j - jump - 1];
            if (i > jump) down[j] -= ways[i - jump - 1][j];
            if (farm[i][j] == '.') ways[i][j] = (i == 0 && j == 0) ? 1 : (side + down[j]) % mod;
            side += ways[i][j];
            down[j] += ways[i][j];  // viz: patch
        }
    }
    return ways[n - 1][m - 1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, jump;
    cin >> n >> m >> jump;
    vector<string> farm(n);
    for (auto& row : farm) cin >> row;
    cout << countRoutes(farm, jump) << '\n';
    return 0;
}
