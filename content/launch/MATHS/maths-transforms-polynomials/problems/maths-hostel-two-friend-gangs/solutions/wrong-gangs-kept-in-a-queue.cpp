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
// g[m] is the number of all arrangements of m students; g[0] is 1. Return the answers for 1..n.
vector<int> twoGangs(int n, const vector<int>& g) {
    vector<int> fact(n + 1, 1), ifact(n + 1, 1);
    for (int i = 1; i <= n; i++) fact[i] = (long long)fact[i - 1] * i % M;
    ifact[n] = power_mod(fact[n], M - 2);
    for (int i = n; i > 0; i--) ifact[i - 1] = (long long)ifact[i] * i % M;
    vector<int> egf(n + 1, 1), slope(n, 0);
    for (int m = 1; m <= n; m++) {
        egf[m] = (long long)g[m] * ifact[m] % M;  // viz: scale
    }
    for (int m = 1; m <= n; m++) slope[m - 1] = (long long)m * egf[m] % M;
    vector<int> ratio = multiply(slope, series_inverse(egf, n));
    vector<int> single(n + 1, 0);
    vector<int> flipped = series_inverse(egf, n + 1);
    for (int m = 1; m <= n; m++) single[m] = (M - flipped[m]) % M;
    vector<int> square = multiply(single, single), result(n, 0);
    long long half = (M + 1) / 2;
    for (int m = 1; m <= n; m++) {
        result[m - 1] = square[m] * half % M * fact[m] % M;  // viz: back
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> g(n + 1, 1);
    for (int i = 1; i <= n; i++) cin >> g[i];
    vector<int> r = twoGangs(n, g);
    for (int i = 0; i < n; i++) cout << r[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
