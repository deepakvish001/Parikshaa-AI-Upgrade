#include <bits/stdc++.h>
using namespace std;

const int M = 998244353;

int power_mod(long long b, long long e) {
    long long r = 1;
    while (e > 0) {
        if (e & 1) r = r * b % M;
        b = b * b % M;
        e >>= 1;
    }
    return (int)r;
}

void ntt(vector<int>& a, bool back) {
    int n = a.size();
    for (int h = back ? 1 : n / 2; h >= 1 && h < n; h = back ? h * 2 : h / 2) {
        long long step = power_mod(3, back ? M - 1 - (M - 1) / (2 * h) : (M - 1) / (2 * h));
        vector<int> w(h, 1);
        for (int i = 1; i < h; i++) w[i] = w[i - 1] * step % M;
        for (int s = 0; s < n; s += 2 * h)
            for (int j = 0; j < h; j++) {
                int u = a[s + j], v = a[s + j + h];
                if (back) {
                    v = (long long)v * w[j] % M;
                    a[s + j + h] = (u - v + M) % M;
                } else {
                    a[s + j + h] = (long long)(u - v + M) * w[j] % M;
                }
                a[s + j] = (u + v) % M;
            }
    }
    if (back) {
        long long shrink = power_mod(n, M - 2);
        for (int& x : a) x = x * shrink % M;
    }
}

// a times the already transformed hb, cyclic of length hb.size()
vector<int> cyclic(vector<int> a, const vector<int>& hb) {
    a.resize(hb.size(), 0);
    ntt(a, false);
    for (size_t i = 0; i < a.size(); i++) a[i] = (long long)a[i] * hb[i] % M;
    ntt(a, true);
    return a;
}

vector<int> multiply(const vector<int>& a, vector<int> b) {
    size_t need = a.size() + b.size() - 1, len = 1;
    while (len < need) len *= 2;
    b.resize(len, 0);
    ntt(b, false);
    vector<int> r = cyclic(a, b);
    r.resize(need);
    return r;
}
vector<int> series_exp(vector<int> f, int n) {
    int len = 1;
    while (len < n) len *= 2;
    f.resize(len, 0);
    vector<int> inv(len + 1, 1);
    for (int i = 2; i <= len; i++) inv[i] = (long long)(M - M / i) * inv[M % i] % M;
    vector<int> g(1, 1), h(1, 1);
    for (int m = 1; m < n; m *= 2) {
        vector<int> hg = g, hh = h, q(m - 1), d(m), e(m);
        hg.resize(2 * m, 0);
        ntt(hg, false);
        for (int i = 1; i < m; i++) q[i - 1] = (long long)i * f[i] % M;
        vector<int> s = cyclic(q, hg);
        hh.resize(2 * m, 0);
        ntt(hh, false);
        for (int i = 0; i < m; i++) d[i] = (M - s[m - 1 + i]) % M;
        vector<int> t = cyclic(d, hh);
        for (int k = 0; k < m; k++) e[k] = (f[m + k] - (long long)t[k] * inv[m + k] % M + M) % M;
        vector<int> y = cyclic(e, hg);
        g.insert(g.end(), y.begin(), y.begin() + m);
        if (2 * m < n) {
            vector<int> p = cyclic(g, hh);
            for (int i = 0; i < m; i++) p[i] = 0;
            vector<int> z = cyclic(p, hh);
            for (int i = m; i < 2 * m; i++) h.push_back((M - z[i]) % M);
        }
    }
    g.resize(n);
    return g;
}
// c[k] and e[k] are the ways for a bundle of k letters; place 0 is 0. Return the counts for 1..n.
vector<int> expressPost(int n, const vector<int>& c, const vector<int>& e) {
    vector<int> fact(n + 1, 1), ifact(n + 1, 1);
    for (int i = 1; i <= n; i++) fact[i] = (long long)fact[i - 1] * i % M;
    ifact[n] = power_mod(fact[n], M - 2);
    for (int i = n; i > 0; i--) ifact[i - 1] = (long long)ifact[i] * i % M;
    vector<int> plain(n + 1, 0), fast(n + 1, 0);
    for (int k = 1; k <= n; k++) {
        plain[k] = (long long)c[k] * ifact[k] % M;
        fast[k] = (long long)e[k] * ifact[k] % M;  // viz: scale
    }
    vector<int> mixed(n + 1, 0);
    for (int k = 1; k <= n; k++) mixed[k] = (plain[k] + fast[k]) % M;
    vector<int> both = series_exp(mixed, n + 1), result(n, 0);
    for (int m = 1; m <= n; m++) {
        result[m - 1] = (long long)both[m] * fact[m] % M;  // viz: back
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> c(n + 1, 0), e(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> c[i];
    for (int i = 1; i <= n; i++) cin >> e[i];
    vector<int> r = expressPost(n, c, e);
    for (int i = 0; i < n; i++) cout << r[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
