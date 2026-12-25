#include <bits/stdc++.h>
using namespace std;

// Return the fewest beads to pull out, or -1.
int fewestPulls(const string& s) {
    int n = s.size();
    vector<vector<int>> g(n, vector<int>(n, 0));
    for (int l = n - 1; l >= 0; l--) {
        g[l][l] = 1;  // viz: one
        for (int r = l + 1; r < n; r++) {
            if (s[l] != s[r]) continue;
            int best = r - l <= 2 ? 2 : 0;
            for (int i = l + 1; i <= l + 2; i++)
                for (int j = r - 2; j <= r - 1; j++)
                    if (i <= j && g[i][j] && g[i][j] + 2 > best) best = g[i][j] + 2;
            g[l][r] = best;  // viz: pair
        }
    }
    int kept = 0;
    for (int l = 0; l <= 1; l++)
        for (int r = n - 2; r <= n - 1; r++)
            if (l <= r && r < n && g[l][r] > kept) kept = g[l][r];
    return kept ? n - kept : -1;
}

int main() {
    string s;
    cin >> s;
    cout << fewestPulls(s) << '\n';
    return 0;
}
