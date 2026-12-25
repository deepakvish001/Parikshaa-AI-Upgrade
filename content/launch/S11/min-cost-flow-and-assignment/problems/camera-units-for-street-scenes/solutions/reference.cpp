#include <bits/stdc++.h>
using namespace std;

void hungarian(int n, int m, const vector<vector<int>>& a, vector<long long>& u, vector<long long>& v, vector<int>& p) {
    const long long far = (long long)1e18;
    u.assign(n + 1, 0);
    v.assign(m + 1, 0);
    p.assign(m + 1, 0);
    vector<int> way(m + 1, 0);
    for (int i = 1; i <= n; i++) {
        p[0] = i;
        int j0 = 0;
        vector<long long> low(m + 1, far);
        vector<char> used(m + 1, 0);
        do {
            used[j0] = 1;
            int i0 = p[j0], j1 = 0;
            long long delta = far;
            for (int j = 1; j <= m; j++) {
                if (used[j]) continue;
                long long cur = a[i0 - 1][j - 1] - u[i0] - v[j];
                if (cur < low[j]) { low[j] = cur; way[j] = j0; }
                if (low[j] < delta) { delta = low[j]; j1 = j; }
            }
            for (int j = 0; j <= m; j++) {
                if (used[j]) { u[p[j]] += delta; v[j] -= delta; }
                else low[j] -= delta;
            }
            j0 = j1;
        } while (p[j0] != 0);
        while (j0) {
            int j1 = way[j0];
            p[j0] = p[j1];
            j0 = j1;
        }
    }
}

// Scene i runs from s[i] to e[i] at metre x[i].
long long cheapestShoot(int n, int h, const vector<int>& s, const vector<int>& e, const vector<int>& x) {
    vector<vector<int>> a(n, vector<int>(2 * n, h));
    for (int j = 0; j < n; j++)
        for (int i = 0; i < n; i++) {
            int walk = abs(x[i] - x[j]);
            a[j][i] = e[i] + walk <= s[j] ? walk : 1000000000;
        }
    vector<long long> u, v;
    vector<int> p;
    hungarian(n, 2 * n, a, u, v, p);
    long long total = 0;
    for (int j = 1; j <= 2 * n; j++)
        if (p[j]) total += a[p[j] - 1][j - 1];  // viz: link
    return total;
}

int main() {
    int n, h;
    cin >> n >> h;
    vector<int> s(n), e(n), x(n);
    for (int i = 0; i < n; i++) cin >> s[i] >> e[i] >> x[i];
    cout << cheapestShoot(n, h, s, e, x) << '\n';
    return 0;
}
