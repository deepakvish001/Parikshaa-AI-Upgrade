#include <bits/stdc++.h>
using namespace std;

int editCost(const string& s, const string& t, int r, int o, int e) {
    int n = s.size(), m = t.size();
    const int INF = 1000000000;
    vector<int> best(m + 1, 0), cut(m + 1, INF);
    for (int j = 1; j <= m; j++) best[j] = o + e * j;
    for (int i = 1; i <= n; i++) {
        int diag = best[0], grow = INF;
        best[0] = o + e * i;
        for (int j = 1; j <= m; j++) {
            int up = best[j];
            cut[j] = min(cut[j] + e, up + o + e);
            grow = min(grow + e, best[j - 1] + o + e);
            best[j] = min({diag + (s[i - 1] == t[j - 1] ? 0 : r), cut[j], grow});
            diag = up;
        }
        int done = i;  // viz: row
        (void)done;
    }
    return best[m];
}

int main() {
    string s, t;
    int r, o, e;
    cin >> s >> t >> r >> o >> e;
    cout << editCost(s, t, r, o, e) << '\n';
    return 0;
}
