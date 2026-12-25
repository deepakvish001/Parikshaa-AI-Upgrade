#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;
long long power(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

// c with s[m] = sum of c[j] * s[m-1-j] for all m >= c.size()
vector<long long> shortestRule(const vector<long long>& s) {
    vector<long long> c, old;
    long long oldGap = 1;
    int oldAt = -1;
    for (int m = 0; m < (int)s.size(); m++) {
        long long guess = 0;
        for (int j = 0; j < (int)c.size(); j++) guess = (guess + c[j] * s[m - 1 - j]) % MOD;
        long long gap = (s[m] - guess + MOD) % MOD;
        if (gap == 0) continue;
        if (oldAt < 0) {
            c.assign(m + 1, 0);
            oldAt = m;
            oldGap = gap;
            continue;
        }
        long long f = gap * power(oldGap, MOD - 2) % MOD;
        vector<long long> before = c;
        int shift = m - oldAt - 1;
        if (shift + 1 + old.size() > c.size()) c.resize(shift + 1 + old.size(), 0);
        c[shift] = (c[shift] + f) % MOD;
        for (int j = 0; j < (int)old.size(); j++) c[shift + 1 + j] = (c[shift + 1 + j] + (MOD - f) * old[j]) % MOD;
        if (m - (int)before.size() > oldAt - (int)old.size()) {
            old = before;
            oldAt = m;
            oldGap = gap;
        }
    }
    return c;
}

// all lists have index 0 for the desk (with zeros) and 1..n for the stations
long long expectedSeconds(const vector<long long>& t, const vector<int>& a, const vector<long long>& x,
                          const vector<int>& b, const vector<long long>& y) {
    int n = (int)t.size() - 1;
    vector<long long> toA(n + 1, 0), toB(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        long long inv = power(x[i] + y[i], MOD - 2);
        toA[i] = x[i] * inv % MOD;
        toB[i] = y[i] * inv % MOD;
    }
    vector<vector<long long>> g(n + 1, vector<long long>(n + 2, 0));
    for (int i = 1; i <= n; i++) {
        g[i][i] = 1;
        g[i][n + 1] = t[i];
        if (a[i]) g[i][a[i]] = (g[i][a[i]] + MOD - toA[i]) % MOD;
        if (b[i]) g[i][b[i]] = (g[i][b[i]] + MOD - toB[i]) % MOD;
    }
    for (int col = 1; col <= n; col++) {
        int at = col;
        while (g[at][col] == 0) at++;
        swap(g[at], g[col]);
        long long inv = power(g[col][col], MOD - 2);
        for (int j = col; j <= n + 1; j++) g[col][j] = g[col][j] * inv % MOD;
        for (int i = 1; i <= n; i++) {
            long long f = g[i][col];
            if (i == col || f == 0) continue;
            for (int j = col; j <= n + 1; j++) g[i][j] = (g[i][j] + (MOD - f) * g[col][j]) % MOD;
        }
    }
    if (n > 0) return g[1][n + 1];
    vector<long long> now = t, later(n + 1, 0), s;
    for (int m = 0; m < 2 * n; m++) {
        s.push_back(now[1]);
        for (int i = 1; i <= n; i++) later[i] = (toA[i] * now[a[i]] + toB[i] * now[b[i]]) % MOD;
        swap(now, later);  // viz: move
    }
    vector<long long> c = shortestRule(s);
    // the sum of all s[m] is N(1) / Q(1) with Q = 1 - c[0] z - c[1] z^2 - ...
    long long left = 1, top = 0;
    for (int j = 0; j < (int)c.size(); j++) {
        top = (top + left * s[c.size() - 1 - j]) % MOD;
        left = (left - c[j] + MOD) % MOD;
    }
    return top * power(left, MOD - 2) % MOD;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> t(n + 1, 0), x(n + 1, 0), y(n + 1, 0);
    vector<int> a(n + 1, 0), b(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> t[i] >> a[i] >> x[i] >> b[i] >> y[i];
    cout << expectedSeconds(t, a, x, b, y) << '\n';
    return 0;
}
