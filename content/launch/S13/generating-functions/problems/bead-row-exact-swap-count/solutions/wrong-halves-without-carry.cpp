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

// f[0..l) is known, and total[i] already holds its part of the sum for l <= i < r.
void solve(int l, int r, const vector<long long>& s, vector<long long>& f, vector<long long>& total,
           const vector<long long>& inv) {
    if (r - l <= 64) {
        for (int i = max(l, 1); i < r; i++) {
            long long here = total[i];
            for (int j = l; j < i; j++) here = (here + f[j] * s[i - j]) % MOD;
            f[i] = here * inv[i] % MOD;  // viz: term
        }
        return;
    }
    int mid = (l + r) / 2;
    solve(l, mid, s, f, total, inv);
    vector<long long> part = multiply(vector<long long>(f.begin() + l, f.begin() + mid),
                                      vector<long long>(s.begin(), s.begin() + (r - l)), r - l);
    if (l == 0) for (int i = mid; i < r; i++) total[i] = (total[i] + part[i - l]) % MOD;
    solve(mid, r, s, f, total, inv);
}

// counts[i] is the number of beads of shade i + 1. Return the number of rows that need k swaps.
long long countRows(int k, const vector<long long>& counts) {
    long long beads = 0;
    vector<long long> big(k + 2, 0), s(k + 1, 0), f(k + 1, 0), total(k + 1, 0), inv(k + 2, 1);
    for (long long c : counts) {
        beads += c;
        big[min(c, k + 1LL)]++;
    }
    long long blocks = big[k + 1];  // shades with at least i beads
    for (int i = k; i > 0; i--) {
        blocks += big[i];
        long long power_of_i = blocks - (i <= beads ? 1 : 0);
        for (int j = i; j <= k; j += i) s[j] += power_of_i * i;
    }
    for (auto& x : s) x = (x % MOD + MOD) % MOD;
    for (int i = 2; i <= k; i++) inv[i] = (MOD - MOD / i) * inv[MOD % i] % MOD;
    f[0] = 1;
    solve(0, k + 1, s, f, total, inv);
    return f[k];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, k;
    cin >> m >> k;
    vector<long long> counts(m);
    for (auto& c : counts) cin >> c;
    cout << countRows(k, counts) << '\n';
    return 0;
}
