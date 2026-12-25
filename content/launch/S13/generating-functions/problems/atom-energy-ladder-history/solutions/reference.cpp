#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;
long long power(long long b, long long e) {
    long long r = 1;
    for (b %= MOD; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

void ntt(vector<long long>& a, bool back) {
    int n = a.size();
    for (int i = 1, j = 0; i < n; i++) {
        int bit = n >> 1;
        for (; j & bit; bit >>= 1) j ^= bit;
        j ^= bit;
        if (i < j) swap(a[i], a[j]);
    }
    vector<long long> root(max(1, n / 2));
    for (int len = 2; len <= n; len <<= 1) {
        int half = len / 2;
        long long w = power(3, (MOD - 1) / len);
        if (back) w = power(w, MOD - 2);
        root[0] = 1;
        for (int i = 1; i < half; i++) root[i] = root[i - 1] * w % MOD;
        for (int s = 0; s < n; s += len)
            for (int i = 0; i < half; i++) {
                long long u = a[s + i], v = a[s + i + half] * root[i] % MOD;
                a[s + i] = u + v >= MOD ? u + v - MOD : u + v;
                a[s + i + half] = u - v < 0 ? u - v + MOD : u - v;
            }
    }
    if (back) {
        long long f = power(n, MOD - 2);
        for (auto& x : a) x = x * f % MOD;
    }
}

vector<long long> multiply(vector<long long> a, vector<long long> b, int keep) {
    int n = 1, need = a.size() + b.size() - 1;
    while (n < need) n <<= 1;
    a.resize(n);
    b.resize(n);
    ntt(a, false);
    ntt(b, false);
    for (int i = 0; i < n; i++) a[i] = a[i] * b[i] % MOD;
    ntt(a, true);
    a.resize(keep);
    return a;
}

typedef vector<vector<long long>> Mat;  // the four entries in the order 00, 01, 10, 11

Mat join(Mat high, Mat low, int levels) {
    int n = 1;
    while (n < levels + 2) n <<= 1;
    for (auto& x : high) x.resize(n), ntt(x, false);
    for (auto& x : low) x.resize(n), ntt(x, false);
    Mat out(4, vector<long long>(n));
    for (int k = 0; k < 4; k++) {
        int i = k & 2, j = k & 1;
        for (int t = 0; t < n; t++) out[k][t] = (high[i][t] * low[j][t] + high[i + 1][t] * low[2 + j][t]) % MOD;
        ntt(out[k], true);
        out[k].resize(levels + 2);
    }
    return out;
}

// Entry 00 of the result is the determinant of I - xT for the levels l..r-1.
Mat product(const vector<long long>& stay, const vector<long long>& both, int l, int r) {
    if (r - l <= 32) {
        int size = r - l + 2;
        Mat m(4, vector<long long>(size, 0));
        m[0][0] = m[3][0] = 1;
        for (int i = l; i < r; i++) {
            long long a = (MOD - stay[i]) % MOD, b = (MOD - both[i]) % MOD;  // viz: level
            for (int j = 0; j < 2; j++) {
                vector<long long> top = m[j];
                for (int t = 1; t < size; t++) {
                    m[j][t] = (m[j][t] + a * top[t - 1]) % MOD;
                    if (t > 1) m[j][t] = (m[j][t] + b * m[2 + j][t - 2]) % MOD;
                }
                m[2 + j] = top;
            }
        }
        return m;
    }
    int mid = (l + r) / 2;
    return join(product(stay, both, mid, r), product(stay, both, l, mid), r - l);
}

// stay[i], up[i], down[i] belong to level i + 1. Return the number of histories.
long long countHistories(int n, int s, int e, const vector<long long>& stay, const vector<long long>& up,
                         const vector<long long>& down) {
    int m = stay.size(), lo = min(s, e) - 1, hi = max(s, e) - 1;
    n -= hi - lo;
    if (n < 0) return 0;
    long long direct = 1;
    for (int i = lo; i < hi; i++) direct = direct * (s < e ? up[i] : down[i]) % MOD;
    vector<long long> both(m, 0), level(m);
    for (int i = 0; i < m; i++) level[i] = stay[i] % MOD;
    for (int i = 1; i < m; i++) both[i] = (up[i - 1] % MOD) * (down[i - 1] % MOD) % MOD;
    Mat below = product(level, both, 0, lo), middle = product(level, both, lo, hi + 1);
    Mat above = product(level, both, hi + 1, m);
    vector<long long> q = join(above, join(middle, below, hi + 1), m)[0];
    vector<long long> p = multiply(below[0], above[0], m + 1);
    for (auto& x : p) x = x * direct % MOD;
    int size = 1;
    while (size < 2 * m + 2) size <<= 1;
    while (n > 0) {
        q.resize(m + 1);
        vector<long long> flip = q;
        for (int i = 1; i <= m; i += 2) flip[i] = (MOD - flip[i]) % MOD;
        p.resize(size);
        q.resize(size);
        flip.resize(size);
        ntt(p, false);
        ntt(q, false);
        ntt(flip, false);
        for (int i = 0; i < size; i++) {
            p[i] = p[i] * flip[i] % MOD;
            q[i] = q[i] * flip[i] % MOD;
        }
        ntt(p, true);
        ntt(q, true);
        for (int i = 0; i <= m; i++) {
            p[i] = p[2 * i + n % 2];
            q[i] = q[2 * i];
        }
        p.resize(m + 1);
        n /= 2;  // viz: halve
    }
    return p[0];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, n, s, e;
    cin >> m >> n >> s >> e;
    vector<long long> stay(m), up(m - 1), down(m - 1);
    for (auto& x : stay) cin >> x;
    for (auto& x : up) cin >> x;
    for (auto& x : down) cin >> x;
    cout << countHistories(n, s, e, stay, up, down) << '\n';
    return 0;
}
