#include <bits/stdc++.h>
using namespace std;

// Correct, but slow: reads every cell of every plot, about (n - a + 1)(m - b + 1) * a * b steps.
array<int, 3> flattestPlot(const vector<int>& h, int n, int m, int a, int b) {
    int best = -1, br = 0, bc = 0;
    for (int r = 0; r + a <= n; r++)
        for (int c = 0; c + b <= m; c++) {
            int top = 0, low = 9;
            for (int i = r; i < r + a; i++)
                for (int j = c; j < c + b; j++) {
                    top = max(top, h[i * m + j]);
                    low = min(low, h[i * m + j]);
                }
            if (best == -1 || top - low < best) {
                best = top - low; br = r + 1; bc = c + 1;
            }
        }
    return {best, br, bc};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, a, b;
    cin >> n >> m >> a >> b;
    vector<int> h(n * m);
    for (int r = 0; r < n; r++) {
        string s;
        cin >> s;
        for (int c = 0; c < m; c++) h[r * m + c] = s[c] - '0';
    }
    array<int, 3> res = flattestPlot(h, n, m, a, b);
    cout << res[0] << ' ' << res[1] << ' ' << res[2] << '\n';
    return 0;
}
