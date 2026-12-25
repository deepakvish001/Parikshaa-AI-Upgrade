#include <bits/stdc++.h>
using namespace std;

int fewestSwitches(const string& a, const string& b, const string& c) {
    int n = a.size(), m = b.size();
    int far = c.size() + 1;
    vector<int> d(m + 1, far), who(m + 1, -1);
    for (int i = 0; i <= n; i++) {
        for (int j = 0; j <= m; j++) {
            if (i == 0 && j == 0) {
                d[0] = 0;
                continue;
            }
            int best = far, src = -1;
            if (i > 0 && d[j] < far && a[i - 1] == c[i + j - 1]) best = d[j] + (who[j] == 1), src = 0;
            if (j > 0 && d[j - 1] < far && b[j - 1] == c[i + j - 1]) {
                int v = d[j - 1] + (who[j - 1] == 0);
                if (v < best) best = v, src = 1;
            }
            d[j] = best, who[j] = src;
        }
    }
    return d[m] < far ? d[m] : -1;
    vector<int> fa(m + 1, far), fb(m + 1, far);
    for (int i = 0; i <= n; i++) {
        for (int j = 0; j <= m; j++) {
            if (i == 0 && j == 0) {
                fa[0] = fb[0] = 0;
                continue;
            }
            int x = far, y = far;
            if (i > 0 && a[i - 1] == c[i + j - 1]) x = std::min(fa[j], fb[j] + 1);
            if (j > 0 && b[j - 1] == c[i + j - 1]) y = std::min(fb[j - 1], fa[j - 1] + 1);
            fa[j] = x, fb[j] = y;  // viz: cell
        }
    }
    int best = std::min(fa[m], fb[m]);
    return best < far ? best : -1;
}

int main() {
    string a, b, c;
    cin >> a >> b >> c;
    cout << fewestSwitches(a, b, c) << '\n';
    return 0;
}
