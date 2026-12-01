#include <bits/stdc++.h>
using namespace std;

// Correct but slow: follows the rule literally and scans the whole column for its highest cell at every step,
// for every strip, instead of finding each column's highest cell once.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<vector<int>> H(n, vector<int>(m));
    for (auto& row : H)
        for (auto& x : row) cin >> x;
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
            int r = 0;
            for (int i = 1; i < n; i++)
                if (H[i][mid] > H[r][mid]) r = i;
            if (mid > c1 && H[r][mid - 1] > H[r][mid]) {
                hi = mid - 1;
            } else if (mid < c2 && H[r][mid + 1] > H[r][mid]) {
                lo = mid + 1;
            } else {
                ar = r;
                ac = mid;
                break;
            }
        }
        out += to_string(ar + 1) + " " + to_string(ac + 1) + "\n";
    }
    cout << out;
    return 0;
}
