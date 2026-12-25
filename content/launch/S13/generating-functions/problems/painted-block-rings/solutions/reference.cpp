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

// chains[i] is the number of chains of length i, chains[0] = 1.
// Return the numbers of painted rings of length 1..n (place i of the result, place 0 is not used).
vector<long long> countRings(int n, long long k, const vector<long long>& chains) {
    long long q = (k - 1) % MOD;
    vector<long long> rest = inverse(chains, n + 1);
    vector<long long> weight(n + 1, 0), a(n + 1, 0), b(n + 1, 0);
    a[0] = b[0] = 1;
    for (int i = 1; i <= n; i++) {
        long long kinds = (MOD - rest[i]) % MOD;
        a[i] = (MOD - q * kinds % MOD) % MOD;
        b[i] = kinds;
        weight[i] = i * kinds % MOD;  // viz: kind
    }
    vector<long long> first = inverse(a, n + 1), second = inverse(b, n + 1), tail(n + 1);
    for (int i = 0; i <= n; i++) tail[i] = (first[i] - second[i] + MOD) * q % MOD;
    return multiply(weight, tail, n + 1);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> chains(n + 1, 1);
    for (int i = 1; i <= n; i++) cin >> chains[i];
    vector<long long> rings = countRings(n, k, chains);
    for (int i = 1; i <= n; i++) cout << rings[i] << (i < n ? ' ' : '\n');
    return 0;
}
