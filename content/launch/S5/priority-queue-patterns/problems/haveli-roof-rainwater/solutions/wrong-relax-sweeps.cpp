#include <bits/stdc++.h>
using namespace std;

// SLOW: starts every inner level at "infinity" and sweeps the roof row by row, setting
// level = max(h, smallest neighbour level), until a sweep changes nothing. Correct, but a long winding
// channel needs one sweep for every step it turns back against the sweep: about 10^9 steps or more.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int rows, cols;
        cin >> rows >> cols;
        vector<int> h(rows * cols);
        for (auto& v : h) cin >> v;
        vector<int> lev(rows * cols, INT_MAX);
        for (int i = 0; i < rows; i++)
            for (int j = 0; j < cols; j++)
                if (i == 0 || j == 0 || i == rows - 1 || j == cols - 1) lev[i * cols + j] = h[i * cols + j];
        bool changed = true;
        while (changed) {
            changed = false;
            for (int i = 1; i < rows - 1; i++)
                for (int j = 1; j < cols - 1; j++) {
                    int c = i * cols + j;
                    int best = min(min(lev[c - cols], lev[c + cols]), min(lev[c - 1], lev[c + 1]));
                    int v = max(h[c], best);
                    if (v < lev[c]) {
                        lev[c] = v;
                        changed = true;
                    }
                }
        }
        long long water = 0, wet = 0;
        for (int c = 0; c < rows * cols; c++)
            if (lev[c] > h[c]) {
                water += lev[c] - h[c];
                wet++;
            }
        cout << water << ' ' << wet << '\n';
    }
    return 0;
}
