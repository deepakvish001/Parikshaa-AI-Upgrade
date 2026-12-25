#include <bits/stdc++.h>
using namespace std;

pair<int, int> bestRoute(const vector<vector<int>>& fee, int k) {
    int m = fee[0].size();
    const int inf = 2000000000;
    vector<vector<int>> table(m, vector<int>(k, inf));
    for (size_t r = 0; r < fee.size(); r++) {
        for (int c = 0; c < m; c++) {
            vector<int> here(k, inf);
            if (r == 0 && c == 0) here[fee[0][0] % k] = fee[0][0];
            for (int left = 0; left < k; left++) {
                int best = table[c][left];
                if (c > 0) best = std::min(best, table[c - 1][left]);
                if (best < inf) {
                    int bill = best + fee[r][c];
                    here[bill % k] = std::min(here[bill % k], bill);
                }
            }
            table[c] = here;  // viz: stop
        }
    }
    for (int waste = 0; waste < k; waste++) {
        int bill = table[m - 1][(k - waste) % k];
        if (bill < inf) return {waste, bill};
    }
    return {0, 0};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<vector<int>> fee(n, vector<int>(m));
    for (auto& row : fee)
        for (int& x : row) cin >> x;
    auto [waste, bill] = bestRoute(fee, k);
    cout << waste << ' ' << bill << '\n';
    return 0;
}
