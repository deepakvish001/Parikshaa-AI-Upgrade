#include <bits/stdc++.h>
using namespace std;

// WRONG (too slow): serves the families in the right order, but looks at every room for every
// family. Correct answers, but 5 * 10^4 families times 5 * 10^4 rooms are 2.5 * 10^9 checks.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> p(n), c(n), b(m), s(m);
    for (int i = 0; i < n; i++) cin >> p[i] >> c[i];
    for (int j = 0; j < m; j++) cin >> b[j] >> s[j];
    vector<int> order(m);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int x, int y) { return s[x] != s[y] ? s[x] > s[y] : x < y; });
    vector<char> taken(n, 0);
    vector<int> ans(m, -1);
    for (int j : order) {
        int best = -1;
        for (int i = 0; i < n; i++)
            if (!taken[i] && c[i] >= s[j] && p[i] <= b[j] && (best == -1 || p[i] > p[best])) best = i;
        if (best != -1) {
            taken[best] = 1;
            ans[j] = best + 1;
        }
    }
    string out;
    for (int j = 0; j < m; j++) out += to_string(ans[j]) + '\n';
    cout << out;
    return 0;
}
