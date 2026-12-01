#include <bits/stdc++.h>
using namespace std;

// Max (wantMax) or min of every window of w values in seq[0], seq[step], ..., seq[(len-1)*step].
// int[] deque of positions; values fall (max) or rise (min) from front to back.
vector<int> windowBest(const vector<int>& seq, int len, int step, int start, int w, bool wantMax) {
    vector<int> dq(len), out;
    int head = 0, tail = 0;
    for (int i = 0; i < len; i++) {
        int x = seq[start + i * step];
        while (tail > head) {
            int y = seq[start + dq[tail - 1] * step];
            if (wantMax ? y <= x : y >= x) tail--;
            else break;
        }
        dq[tail++] = i;
        if (dq[head] <= i - w) head++;
        if (i >= w - 1) out.push_back(seq[start + dq[head] * step]);
    }
    return out;
}

// The max of an a x b plot = the max over its a rows of (the max of b cells in that row).
// Pass 1: window of b along every row. Pass 2: window of a down every column of pass 1.
// Returns {spread, row, column} of the flattest plot, the first one in reading order on ties.
array<int, 3> flattestPlot(const vector<int>& h, int n, int m, int a, int b) {
    int cols = m - b + 1, rows = n - a + 1;
    vector<int> rmax(n * cols), rmin(n * cols);  // rmax[r * cols + c]
    for (int r = 0; r < n; r++) {
        vector<int> mx = windowBest(h, m, 1, r * m, b, true);
        vector<int> mn = windowBest(h, m, 1, r * m, b, false);
        for (int c = 0; c < cols; c++) {
            rmax[r * cols + c] = mx[c];
            rmin[r * cols + c] = mn[c];
        }
    }
    vector<int> pmax(rows * cols), pmin(rows * cols);  // pmax[r * cols + c]: plot with top-left (r, c)
    for (int c = 0; c < cols; c++) {
        vector<int> mx = windowBest(rmax, n, cols, c, a, true);
        vector<int> mn = windowBest(rmin, n, cols, c, a, false);
        for (int r = 0; r < rows; r++) {
            pmax[r * cols + c] = mx[r];
            pmin[r * cols + c] = mn[r];
        }
    }
    int best = -1, br = 0, bc = 0;
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            int top = pmax[r * cols + c];
            int low = pmin[r * cols + c];
            int spread = top - low;  // viz: plot
            if (best == -1 || spread < best) {
                best = spread; br = r + 1; bc = c + 1;  // viz: better
            }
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
