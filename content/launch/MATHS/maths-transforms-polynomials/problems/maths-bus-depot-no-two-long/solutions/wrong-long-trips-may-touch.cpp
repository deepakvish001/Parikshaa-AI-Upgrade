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
vector<int> series_inverse(const vector<int>& f, int n) {
    vector<int> g(1, power_mod(f[0], M - 2));
    for (int m = 1; m < n; m *= 2) {
        vector<int> hg = g;
        hg.resize(2 * m, 0);
        ntt(hg, false);
        vector<int> head(f.begin(), f.begin() + min((int)f.size(), 2 * m));
        vector<int> p = cyclic(head, hg);
        for (int i = 0; i < m; i++) p[i] = 0;
        vector<int> e = cyclic(p, hg);
        for (int i = m; i < 2 * m; i++) g.push_back((M - e[i]) % M);
    }
    g.resize(n);
    return g;
}
// a[L] trips take L hours; a[0] is 0. Return the counts for 1..n modulo 998244353.
vector<int> timetables(int n, int t, const vector<int>& a) {
    vector<int> shorter(n + 1, 0), later(n + 1, 0);
    for (int i = 1; i <= n; i++) (i <= t ? shorter : later)[i] = a[i];
    later[0] = 1;
    vector<int> both = multiply(shorter, later);
    vector<int> den(n + 1, 0);
    den[0] = 1;
    for (int i = 1; i <= n; i++) {
        den[i] = (M - both[i]) % M;  // viz: den
    }
    vector<int> plain(n + 1, 0);
    plain[0] = 1;
    for (int i = 1; i <= n; i++) plain[i] = (M - a[i]) % M;
    vector<int> total = series_inverse(plain, n + 1);
    return vector<int>(total.begin() + 1, total.begin() + n + 1);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, t;
    cin >> n >> t;
    vector<int> a(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> a[i];
    vector<int> r = timetables(n, t, a);
    for (int i = 0; i < n; i++) cout << r[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
