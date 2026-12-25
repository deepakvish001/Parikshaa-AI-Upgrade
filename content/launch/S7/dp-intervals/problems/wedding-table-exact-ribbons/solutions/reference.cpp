#include <bits/stdc++.h>
using namespace std;

int bestRibbons(const string& t, const vector<int>& v, int k) {
    int n = t.size();
    // best[i][j][c]: most joy from guests i .. j-1 with exactly c ribbons
    vector<vector<vector<int>>> best(n + 1, vector<vector<int>>(n + 1, vector<int>(1, 0)));
    for (int i = n - 1; i >= 0; i--) {
        for (int j = i + 1; j <= n; j++) {
            int top = std::min(k, (j - i) / 2);
            vector<int> row(top + 1, -1);
            for (size_t c = 0; c < best[i + 1][j].size(); c++) row[c] = best[i + 1][j][c];
            for (int m = i + 1; m < j; m++) {
                if (t[i] == t[m]) continue;
                const vector<int>& in = best[i + 1][m];
                const vector<int>& out = best[m + 1][j];
                for (int a = 0; a < (int)in.size(); a++)
                    for (int b = 0; b < (int)out.size() && a + b + 1 <= top; b++)
                        if (in[a] >= 0 && out[b] >= 0) row[a + b + 1] = std::max(row[a + b + 1], v[i] * v[m] + in[a] + out[b]);
            }
            best[i][j] = row;  // viz: range
        }
    }
    return k < (int)best[0][n].size() ? best[0][n][k] : -1;
}

int main() {
    int n, k;
    string t;
    cin >> n >> k >> t;
    vector<int> v(n);
    for (int& x : v) cin >> x;
    cout << bestRibbons(t, v, k) << '\n';
    return 0;
}
