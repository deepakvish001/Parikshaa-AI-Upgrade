#include <bits/stdc++.h>
using namespace std;

int longestShared(int k, const string& a, const string& b) {
    int n = a.size(), m = b.size();
    vector<vector<int>> best(n + 1, vector<int>(m + 1, 0)), run = best;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= m; j++) {
            int top = max(best[i - 1][j], best[i][j - 1]);
            if (a[i - 1] == b[j - 1]) {
                run[i][j] = run[i - 1][j - 1] + 1;
                for (int s = k; s <= min(run[i][j], 2 * k - 1); s++) top = max(top, best[i - s][j - s] + s);
            }
            best[i][j] = top;  // viz: letter
        }
    }
    return best[n][m];
}

int main() {
    int k;
    string a, b;
    cin >> k >> a >> b;
    cout << longestShared(k, a, b) << '\n';
    return 0;
}
