#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;
typedef vector<vector<long long>> Matrix;
// trails holds {a, b}, posts are 1-based. Return the number of routes modulo MOD.
long long countRoutes(int n, const vector<pair<int, int>>& trails, int s, int t, long long steps) {
    Matrix adj(n, vector<long long>(n, 0));
    vector<long long> deg(n, 0);
    for (auto [a, b] : trails) {
        adj[a - 1][b - 1] = adj[b - 1][a - 1] = 1;
        deg[a - 1]++;
        deg[b - 1]++;
    }
    s--, t--;
    if (steps == 0) return s == t;
    if (steps == 1) return adj[s][t];
    int size = 2 * n;
    vector<long long> vec(size, 0);
    for (int i = 0; i < n; i++) vec[n + i] = adj[i][t];
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) vec[i] += adj[i][j] * adj[j][t];
    vec[t] -= deg[t] - 1;
    for (int i = 0; i < size; i++) vec[i] = (vec[i] % MOD + MOD) % MOD;
    Matrix step(size, vector<long long>(size, 0));
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) step[i][j] = adj[i][j];
        step[i][n + i] = (MOD + 1 - deg[i]) % MOD;  // viz: post
        step[n + i][i] = 1;
    }
    long long power = steps - 2;
    while (power > 0) {
        if (power & 1) {
            vector<long long> nv(size, 0);
            for (int i = 0; i < size; i++)
                for (int j = 0; j < size; j++) nv[i] = (nv[i] + step[i][j] * vec[j]) % MOD;
            vec = nv;
        }
        power >>= 1;
        if (power > 0) {
            Matrix sq(size, vector<long long>(size, 0));
            for (int i = 0; i < size; i++)
                for (int k = 0; k < size; k++) {
                    if (!step[i][k]) continue;
                    for (int j = 0; j < size; j++) sq[i][j] = (sq[i][j] + step[i][k] * step[k][j]) % MOD;
                }
            step = sq;
        }
    }
    return vec[s];
}

int main() {
    int n, m, s, t;
    long long steps;
    cin >> n >> m >> s >> t >> steps;
    vector<pair<int, int>> trails(m);
    for (auto& [a, b] : trails) cin >> a >> b;
    cout << countRoutes(n, trails, s, t, steps) << '\n';
    return 0;
}
