#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<int> H((size_t)n * m);   // H[r * m + c]: height of row r, column c (0-based)
    for (auto& x : H) cin >> x;
    // top[c]: the row of the highest cell of column c. Every strip uses all rows, so this never changes.
    vector<int> top(m, 0);
    for (int c = 0; c < m; c++) {
        int best = 0;
        for (int r = 1; r < n; r++)
            if (H[(size_t)r * m + c] > H[(size_t)best * m + c]) best = r;
        top[c] = best;
    }
    string out;
    for (int t = 0; t < q; t++) {
        int c1, c2;
        cin >> c1 >> c2;
        c1--;
        c2--;
        int lo = c1, hi = c2;
        int ar = -1, ac = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            int r = top[mid];
            int here = H[(size_t)r * m + mid];
            if (mid > 0 && H[(size_t)r * m + mid - 1] > here) {   // BUG: the strip's left wall is c1, not column 0
                hi = mid - 1;
            } else if (mid < m - 1 && H[(size_t)r * m + mid + 1] > here) {   // BUG: the right wall is c2, not the last column
                lo = mid + 1;
            } else {
                ar = r;
                ac = mid;
                break;
            }
        }
        out += to_string(ar + 1);
        out += ' ';
        out += to_string(ac + 1);
        out += '\n';
    }
    cout << out;
    return 0;
}
