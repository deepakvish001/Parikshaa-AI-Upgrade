#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;
long long power(long long b, long long e) {
    long long r = 1;
    for (b %= MOD; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

// The coefficients 0..top of (c_0 + c_1 y + ... + c_m y^m)^e.
vector<long long> powerTerms(const vector<long long>& kinds, long long e, int top, const vector<long long>& inv) {
    int m = kinds.size() - 1;
    long long under = power(kinds[0], MOD - 2);
    vector<long long> f(top + 1);
    f[0] = power(kinds[0], e);
    for (int g = 1; g <= top; g++) {
        long long total = 0;
        for (int i = 1; i <= min(g, m); i++) {
            long long factor = (i * (e + 1) - g) % MOD;
            total = (total + factor * kinds[i] % MOD * f[g - i]) % MOD;
        }
        f[g] = (total + MOD) % MOD * inv[g] % MOD * under % MOD;  // viz: term
    }
    return f;
}

long long phi(long long d) {
    long long out = d;
    for (long long p = 2; p * p <= d; p++)
        if (d % p == 0) {
            out -= out / p;
            while (d % p == 0) d /= p;
        }
    return d > 1 ? out - out / d : out;
}

// kinds[i] is the number of kinds of beads with i grams. Return the number of bracelets.
long long countBracelets(long long n, int w, const vector<long long>& kinds) {
    vector<long long> inv(w + 2, 1);
    for (int i = 2; i <= w; i++) inv[i] = (MOD - MOD / i) * inv[MOD % i] % MOD;
    long long fixed_rows = 0;
    auto turn = [&](long long d) {
        if (w % d != 0) return;
        fixed_rows = (fixed_rows + phi(d) * powerTerms(kinds, n / d, w / d, inv).back()) % MOD;
    };
    for (long long d = 1; d * d <= n; d++)
        if (n % d == 0) {
            turn(d);
            if (d * d != n) turn(n / d);
        }
    if (n > 0) return fixed_rows * power(n, MOD - 2) % MOD;
    int size = kinds.size();
    if (n % 2 == 1) {
        vector<long long> pairs = powerTerms(kinds, n / 2, w / 2, inv);
        for (int i = 0; i < size; i++)
            if (i <= w && (w - i) % 2 == 0)
                fixed_rows = (fixed_rows + n * kinds[i] % MOD * pairs[(w - i) / 2]) % MOD;
    } else {
        if (w % 2 == 0) fixed_rows = (fixed_rows + n / 2 * powerTerms(kinds, n / 2, w / 2, inv).back()) % MOD;
        vector<long long> pairs = powerTerms(kinds, n / 2 - 1, w / 2, inv);
        for (int i = 0; i < size; i++)
            for (int j = 0; j < size; j++)
                if (i + j <= w && (w - i - j) % 2 == 0) {
                    long long ends = kinds[i] * kinds[j] % MOD * (n / 2) % MOD;
                    fixed_rows = (fixed_rows + ends * pairs[(w - i - j) / 2]) % MOD;
                }
    }
    return fixed_rows * power(2 * n, MOD - 2) % MOD;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    int m, w;
    cin >> n >> m >> w;
    vector<long long> kinds(m + 1);
    for (auto& c : kinds) cin >> c;
    cout << countBracelets(n, w, kinds) << '\n';
    return 0;
}
