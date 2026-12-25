#include <bits/stdc++.h>
using namespace std;

int main() {
    string s, t;
    int g;
    cin >> s >> t >> g;
    int n = s.size(), m = t.size(), best = 0;
    // Along one diagonal, x is the common suffix before the spacer and y the common prefix after it.
    for (int d = -n; d <= m; d++) {
        vector<int> y(n + 2, 0);
        for (int i = n - 1; i >= 0; i--) {
            int j = i + d + g;
            y[i] = j >= 0 && j < m && s[i] == t[j] ? y[i + 1] + 1 : 0;
        }
        int x = 0;
        for (int i = 0; i <= n; i++) {
            int j = i + d;
            if (j > m - g) break;
            if (j < 0) continue;
            x = i && j && s[i - 1] == t[j - 1] ? x + 1 : 0;
            best = max(best, x + y[i]);
        }
    }
    cout << best << '\n';
    return 0;
}
