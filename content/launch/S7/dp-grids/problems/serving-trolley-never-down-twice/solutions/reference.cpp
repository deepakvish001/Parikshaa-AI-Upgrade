#include <bits/stdc++.h>
using namespace std;

int trolleyRoutes(int n, int m) {
    const int mod = 1000000007;
    vector<int> across(m, 0), down(m, 0);
    int total = 0;
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < m; c++) {
            down[c] = across[c];
            across[c] = c > 0 ? (across[c - 1] + down[c - 1]) % mod : 0;
            if (r == 0 && c == 0) across[0] = 1;
            total = (across[c] + down[c]) % mod;  // viz: tile
        }
    }
    return total;
}

int main() {
    int n, m;
    cin >> n >> m;
    cout << trolleyRoutes(n, m) << '\n';
    return 0;
}
