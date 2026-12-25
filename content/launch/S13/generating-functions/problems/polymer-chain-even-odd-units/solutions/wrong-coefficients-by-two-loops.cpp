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

// Return the number of valid chains of n units, modulo MOD.
long long countChains(long long n, int a, int b, int c) {
    int top = max(a, b);
    vector<long long> fact(top + 1, 1), back(top + 1, 1);
    for (int i = 1; i <= top; i++) fact[i] = fact[i - 1] * i % MOD;
    for (int i = 0; i <= top; i++) back[i] = power(fact[i], MOD - 2);
    vector<long long> left(a + 1), right(b + 1);
    for (int i = 0; i <= a; i++) left[i] = fact[a] * back[i] % MOD * back[a - i] % MOD;
    for (int i = 0; i <= b; i++) {
        right[i] = fact[b] * back[i] % MOD * back[b - i] % MOD;
        if ((b - i) % 2 == 1) right[i] = MOD - right[i];
    }
    vector<long long> coef(a + b + 1, 0);
    for (int i = 0; i <= a; i++)
        for (int j = 0; j <= b; j++) coef[i + j] = (coef[i + j] + left[i] * right[j]) % MOD;
    long long e = n % (MOD - 1), total = 0;
    for (int j = 0; j <= a + b; j++) {
        long long base = 2 * j - a - b + c;
        long long term = base == 0 ? 0 : power((base + MOD) % MOD, e);
        total = (total + coef[j] * term) % MOD;  // viz: term
    }
    return total * power(power(2, a + b), MOD - 2) % MOD;
}

int main() {
    long long n;
    int a, b, c;
    cin >> n >> a >> b >> c;
    cout << countChains(n, a, b, c) << '\n';
    return 0;
}
