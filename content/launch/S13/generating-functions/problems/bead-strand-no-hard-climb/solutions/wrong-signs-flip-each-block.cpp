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

// 1 / a(x), the first n terms; the known part doubles each time.
vector<long long> inverse(vector<long long> a, int n) {
    a.resize(n);
    vector<long long> out(1, power(a[0], MOD - 2));
    while ((int)out.size() < n) {
        int have = out.size(), keep = min(2 * have, n);
        vector<long long> fix = multiply(vector<long long>(a.begin(), a.begin() + keep), out, keep);
        fix.erase(fix.begin(), fix.begin() + have);
        for (auto& x : fix) x = (MOD - x) % MOD;
        for (long long x : multiply(out, fix, keep - have)) out.push_back(x);
    }
    return out;
}

// The first keep coefficients of the product of (1 + c * x) over shades[l..r).
vector<long long> climbing(const vector<long long>& shades, int l, int r, int keep) {
    if (r - l <= 32) {
        vector<long long> p(1, 1);
        for (int i = l; i < r; i++) {
            p.push_back(0);
            for (int j = p.size() - 1; j > 0; j--) p[j] = (p[j] + shades[i] % MOD * p[j - 1]) % MOD;
        }
        if ((int)p.size() > keep) p.resize(keep);
        return p;
    }
    int mid = (l + r) / 2;
    vector<long long> a = climbing(shades, l, mid, keep), b = climbing(shades, mid, r, keep);
    return multiply(a, b, min(keep, (int)(a.size() + b.size()) - 1));
}

// shades[i] is the number of shades of level i + 1. Return the number of strands that do not break.
long long countStrands(int n, int k, const vector<long long>& shades) {
    vector<long long> climb = climbing(shades, 0, shades.size(), n + 1);
    vector<long long> signed_series(n + 1, 0);
    for (int j = 0; j <= n; j++) {
        long long e = j < (int)climb.size() ? climb[j] : 0;
        if (j % k > 1) e = 0;
        signed_series[j] = (j % k == 1) != (j / k >= 2 && j / k % 2 == 0) ? (MOD - e) % MOD : e;  // viz: sign
    }
    return inverse(signed_series, n + 1)[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<long long> shades(m);
    for (auto& c : shades) cin >> c;
    cout << countStrands(n, k, shades) << '\n';
    return 0;
}
