#include <bits/stdc++.h>
using namespace std;

struct Block {
    long long cost;
    int height, width, extra;
};

Block bestBlock(int rows, int cols, int a, int b, int k) {
    Block best{LLONG_MAX, 0, 0, 0};
    for (int height = std::max(a, rows); height <= rows; height++) {
        int q = k / (height - a + 1), r = k % (height - a + 1);
        int width = q + b - 1;
        long long cost = (long long)height * width + (r ? r + a - 1 : 0);  // viz: try
        if (width + (r > 0) <= cols && cost < best.cost) best = {cost, height, width, r ? r + a - 1 : 0};
    }
    return best;
}

// Return n strings of length m ('#' marble, '.' plain), or an empty vector if k places are impossible.
vector<string> layMarble(int n, int m, int a, int b, int k) {
    if (k > (long long)std::max(0, n - a + 1) * std::max(0, m - b + 1)) return {};
    vector<string> grid(n, string(m, '.'));
    if (k == 0) return grid;
    Block pick = bestBlock(n, m, a, b, k);
    for (int i = 0; i < pick.height; i++)
        for (int j = 0; j < pick.width; j++) grid[i][j] = '#';
    for (int i = 0; i < pick.extra; i++) grid[i][pick.width] = '#';
    return grid;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, m, a, b, k;
        cin >> n >> m >> a >> b >> k;
        vector<string> grid = layMarble(n, m, a, b, k);
        if (grid.empty()) cout << -1 << '\n';
        for (const string& row : grid) cout << row << '\n';
    }
    return 0;
}
