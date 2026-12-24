#include <bits/stdc++.h>
using namespace std;

int fewestSwitches(const string& a, const string& b, const string& c) {
    int n = a.size(), m = b.size();
    const int big = 1000000000;
    vector<int> fa(m + 1, big), fb(m + 1, big);
    int best = big;
    for (int i = 0; i <= n; i++) {
        for (int j = 0; j <= m; j++) {
            if (i == 0 && j == 0) continue;
            char z = c[i + j - 1];
            int na = big, nb = big;
            if (i && a[i - 1] == z) na = (i == 1 && j == 0) ? 0 : min(fa[j], fb[j] + 1);
            if (j && b[j - 1] == z) nb = (i == 0 && j == 1) ? 0 : min(fb[j - 1], fa[j - 1] + 1);
            fa[j] = na;
            fb[j] = nb;
        }
        best = min(fa[m], fb[m]);  // viz: row
    }
    return best < big ? best : -1;
}

int main() {
    string a, b, c;
    cin >> a >> b >> c;
    cout << fewestSwitches(a, b, c) << '\n';
    return 0;
}
