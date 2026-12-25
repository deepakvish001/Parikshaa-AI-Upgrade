#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;

static long long power_of(long long base, long long e) {
    long long r = 1;
    for (; e; e >>= 1, base = base * base % MOD)
        if (e & 1) r = r * base % MOD;
    return r;
}
static void ntt(vector<long long>& p, bool back) {
    int n = p.size();
    for (int i = 1, j = 0; i < n; i++) {
        int bit = n >> 1;
        for (; j & bit; bit >>= 1) j ^= bit;
        j |= bit;
        if (i < j) swap(p[i], p[j]);
    }
    for (int len = 2; len <= n; len <<= 1) {
        long long root = power_of(3, (MOD - 1) / len);
        if (back) root = power_of(root, MOD - 2);
        vector<long long> w(len / 2, 1);
        for (int i = 1; i < len / 2; i++) w[i] = w[i - 1] * root % MOD;
        for (int i = 0; i < n; i += len)
            for (int j = 0; j < len / 2; j++) {
                long long u = p[i + j], v = p[i + j + len / 2] * w[j] % MOD;
                p[i + j] = (u + v) % MOD;
                p[i + j + len / 2] = (u - v + MOD) % MOD;
            }
    }
    if (back) {
        long long inv = power_of(n, MOD - 2);
        for (long long& x : p) x = x * inv % MOD;
    }
}
// Return the number of chains of this length that are not weak, mod 998244353.
long long countChains(int length, int c, const vector<int>& a) {
    int size = length + 1;
    vector<long long> f(size, 0);
    f[0] = 1;
    for (int x : a) {
        long long step = (long long)x * (c + 1);
        for (long long j = x; j < size; j += step) f[j] -= 1;  // viz: plus
        for (long long j = step; j < size; j += step) f[j] += 1;  // viz: minus
    }
    for (long long& v : f) v = ((v % MOD) + MOD) % MOD;
    vector<long long> inverse(size, 0);
    inverse[0] = 1;
    for (int total = 1; total < size; total++) {
        long long sum = 0;
        for (int j = 1; j <= total; j++) sum = (sum + (MOD - f[j]) * inverse[total - j]) % MOD;
        inverse[total] = sum;
    }
    return inverse[length];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int length, c, d;
    cin >> length >> c >> d;
    vector<int> a(d);
    for (int& x : a) cin >> x;
    cout << countChains(length, c, a) << '\n';
    return 0;
}
