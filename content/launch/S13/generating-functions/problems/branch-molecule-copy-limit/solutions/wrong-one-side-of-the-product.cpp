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

int atoms;
long long elements, copies;
vector<long long> f, s, total, inv;

// a[l..r) and zeros behind it, len numbers in all
vector<long long> piece(const vector<long long>& a, int l, int r, int len) {
    vector<long long> out(a.begin() + l, a.begin() + r);
    out.resize(len);
    return out;
}

// f[0..l) is known, and total[i] already holds its part of the sum for l <= i < r.
void grow(int l, int r) {
    if (l >= atoms) return;
    if (r - l <= 64) {
        for (int i = l; i < min(r, atoms); i++) {
            long long here = total[i];
            for (int a = l; a < i; a++) here = (here + f[a] * s[i - a]) % MOD;
            if (l > 0)
                for (int b = l; b <= i; b++) here = (here + s[b] * f[i - b]) % MOD;
            f[i] = i == 0 ? 1 : here * inv[i] % MOD;  // viz: atom
            long long d = i + 1, add = elements * f[i] % MOD * d % MOD, far = (copies + 1) * d;
            for (long long j = d; j < atoms; j += d) s[j] = (s[j] + add) % MOD;
            for (long long j = far; j < atoms; j += far) s[j] = (s[j] + (MOD - add) * (copies + 1)) % MOD;
        }
        return;
    }
    int mid = (l + r) / 2;
    grow(l, mid);
    if (mid >= atoms) return;
    int len = r - l;  // sums that pass len wrap around to places before mid, which are not read
    vector<long long> a = piece(f, l, mid, len), b = piece(s, 0, l == 0 ? mid : len, len);
    ntt(a, false);
    ntt(b, false);
    for (int i = 0; i < len; i++) a[i] = a[i] * b[i] % MOD;
    if (l > 0) {
        vector<long long> x = piece(s, l, mid, len), y = piece(f, 0, len, len);
        ntt(x, false);
        ntt(y, false);
        for (int i = 0; i < len; i++) a[i] = (a[i] + 0 * x[i] * y[i]) % MOD;
    }
    ntt(a, true);
    for (int i = mid; i < r; i++) total[i] = (total[i] + a[i - l]) % MOD;
    grow(mid, r);
}

long long countMolecules(int n, long long c, long long k) {
    int size = 1;
    while (size < n) size *= 2;
    atoms = n;
    elements = c % MOD;
    copies = min(k, (long long)n);
    f.assign(size, 0);  // f[i]: sets of branches with i atoms in total
    s.assign(size, 0);
    total.assign(size, 0);
    inv.assign(n + 2, 1);
    for (int i = 2; i <= n; i++) inv[i] = (MOD - MOD / i) * inv[MOD % i] % MOD;
    grow(0, size);
    return elements * f[n - 1] % MOD;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n, c, k;
    cin >> n >> c >> k;
    cout << countMolecules(n, c, k) << '\n';
    return 0;
}
