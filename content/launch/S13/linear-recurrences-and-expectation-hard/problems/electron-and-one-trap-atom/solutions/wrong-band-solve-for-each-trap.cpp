#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;
long long power(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

// w[i] are the 2b weights of atom i, for i = 1..n. Return the answers for the traps 1..n.
vector<long long> hopsWithTrap(int n, int b, int s, const vector<vector<int>>& w) {
    vector<vector<long long>> rows(n + b + 1, vector<long long>(2 * b + 1, 0));  // rows[i][b + d] is column i + d
    vector<long long> hops(n + b + 1, 0), pivot(n + b + 1, 0), line(n + b + 1, 0), chance(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        for (int d = 1; d <= b; d++) {
            if (i - d >= 1) rows[i][b - d] = (MOD - w[i][b - d]) % MOD;
            if (i + d <= n) rows[i][b + d] = (MOD - w[i][b + d - 1]) % MOD;
        }
        for (int x : w[i]) hops[i] += x;
        rows[i][b] = hops[i];
    }
    // up[i][u]: entry (i, i+u) divided by the pivot; low[i][u]: the factor of row i+u
    vector<vector<long long>> up(n + b + 1, vector<long long>(b + 1, 0)), low = up;
    for (int i = 1; i <= n; i++) {
        long long inv = pivot[i] = power(rows[i][b], MOD - 2);
        for (int u = 1; u <= b; u++) up[i][u] = rows[i][b + u] * inv % MOD;
        for (int t = 1; t <= b && i + t <= n; t++) {
            auto& below = rows[i + t];
            long long f = below[b - t] * inv % MOD;
            low[i][t] = f;
            for (int u = 1; u <= b; u++) below[b - t + u] = (below[b - t + u] + (MOD - f) * rows[i][b + u]) % MOD;
            hops[i + t] = (hops[i + t] + (MOD - f) * hops[i]) % MOD;  // viz: down
        }
    }
    // row s of the inverse, first half
    line[s] = 1;
    for (int i = s; i <= n; i++) {
        for (int u = 1; u <= b; u++) line[i + u] = (line[i + u] + (MOD - line[i]) * up[i][u]) % MOD;
        line[i] = line[i] * pivot[i] % MOD;
    }
    long long near[4][4] = {};  // inverse at rows and columns i..i+b
    for (int i = n; i >= 1; i--) {
        hops[i] = hops[i] * pivot[i] % MOD;
        for (int u = 1; u <= b; u++) {
            hops[i] = (hops[i] + (MOD - up[i][u]) * hops[i + u]) % MOD;
            line[i] = (line[i] + (MOD - low[i][u]) * line[i + u]) % MOD;
        }
        for (int r = b; r >= 1; r--)
            for (int c = b; c >= 1; c--) near[r][c] = near[r - 1][c - 1];
        for (int v = 1; v <= b; v++) {
            near[0][v] = near[v][0] = 0;
            for (int u = 1; u <= b; u++) {
                near[0][v] = (near[0][v] + (MOD - up[i][u]) * near[u][v]) % MOD;
                near[v][0] = (near[v][0] + (MOD - low[i][u]) * near[v][u]) % MOD;
            }
        }
        near[0][0] = pivot[i];
        for (int u = 1; u <= b; u++) near[0][0] = (near[0][0] + (MOD - up[i][u]) * near[u][0]) % MOD;
        chance[i] = line[i] * power(near[0][0], MOD - 2) % MOD;  // viz: back
    }
    vector<long long> again;
    for (int trap = 1; trap <= n; trap++) {
        vector<vector<long long>> m(n + b + 1, vector<long long>(2 * b + 1, 0));
        vector<long long> e(n + b + 1, 0);
        for (int i = 1; i <= n; i++) {
            m[i][b] = 1;
            if (i == trap) continue;
            m[i][b] = 0;
            for (int d = 1; d <= b; d++) {
                if (i - d >= 1) m[i][b - d] = (MOD - w[i][b - d]) % MOD;
                if (i + d <= n) m[i][b + d] = (MOD - w[i][b + d - 1]) % MOD;
                m[i][b] += w[i][b - d] + w[i][b + d - 1];
            }
            e[i] = m[i][b];
        }
        for (int i = 1; i <= n; i++) {
            long long inv = power(m[i][b], MOD - 2);
            for (int u = 1; u <= b; u++) m[i][b + u] = m[i][b + u] * inv % MOD;
            e[i] = e[i] * inv % MOD;
            for (int t = 1; t <= b && i + t <= n; t++) {
                long long f = MOD - m[i + t][b - t];
                for (int u = 1; u <= b; u++) m[i + t][b - t + u] = (m[i + t][b - t + u] + f * m[i][b + u]) % MOD;
                e[i + t] = (e[i + t] + f * e[i]) % MOD;
            }
        }
        for (int i = n; i >= 1; i--)
            for (int u = 1; u <= b; u++) e[i] = (e[i] + (MOD - m[i][b + u]) * e[i + u]) % MOD;
        again.push_back(e[s]);
    }
    if (n > 0) return again;
    vector<long long> answer;
    for (int i = 1; i <= n; i++) answer.push_back((hops[s] + (MOD - chance[i]) * hops[i]) % MOD);
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, b, s;
    cin >> n >> b >> s;
    vector<vector<int>> w(n + 1, vector<int>(2 * b));
    for (int i = 1; i <= n; i++)
        for (int& x : w[i]) cin >> x;
    for (long long x : hopsWithTrap(n, b, s, w)) cout << x << ' ';
    cout << '\n';
    return 0;
}
