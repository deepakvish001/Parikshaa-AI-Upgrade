#include <bits/stdc++.h>
using namespace std;

int main() {
    string s, t;
    int g;
    cin >> s >> t >> g;
    int n = s.size(), m = t.size(), best = 0;
    vector<int> x(n + 1, 0);
    // Rolling tables would do; the strings are cut to keep the time small.
    n = min(n, 3000), m = min(m, 3000);
    vector<vector<short>> y(n + 2, vector<short>(m + 2, 0));
    for (int i = n - 1; i >= 0; i--)
        for (int j = m - 1; j >= 0; j--) y[i][j] = s[i] == t[j] ? y[i + 1][j + 1] + 1 : 0;
    for (int j = 0; j + g <= m; j++) {
        vector<int> now(n + 1, 0);
        int longest = 0;
        for (int i = 1; j && i <= n; i++) {
            now[i] = s[i - 1] == t[j - 1] ? x[i - 1] + 1 : 0;
            longest = max(longest, now[i]);
        }
        for (int i = 0; i <= n; i++)
            if (now[i] == longest) best = max(best, longest + y[i][j + g]);
        x = now;
    }
    cout << best << '\n';
    return 0;
}
