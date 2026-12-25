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

// Renting room j costs f[j] and it holds cap[j] actors; d[i][j] is a fare.
long long cheapestRooms(int n, int m, const vector<int>& f, const vector<int>& cap, const vector<vector<int>>& d) {
    long long best = -1;
    for (int mask = 1; mask < (1 << m); mask++) {
        long long rent = 0;
        vector<int> places;
        for (int j = 0; j < m; j++)
            if (mask >> j & 1) {
                rent += f[j];
                places.insert(places.end(), cap[j], j);
            }
        int s = places.size();
        if (s < n) continue;
        vector<vector<int>> a(n, vector<int>(s));
        for (int i = 0; i < n; i++)
            for (int k = 0; k < s; k++) a[i][k] = d[i][places[k]];
        vector<long long> u, v;
        vector<int> p;
        hungarian(n, s, a, u, v, p);
        long long total = rent - v[0];  // viz: tried
        if (best < 0 || total < best) best = total;
    }
    return best;
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<int> f(m), cap(m);
    for (int& x : f) cin >> x;
    for (int& x : cap) cin >> x;
    vector<vector<int>> d(n, vector<int>(m));
    for (auto& row : d)
        for (int& x : row) cin >> x;
    cout << cheapestRooms(n, m, f, cap, d) << '\n';
    return 0;
}
