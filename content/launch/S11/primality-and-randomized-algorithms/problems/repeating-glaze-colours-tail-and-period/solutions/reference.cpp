#include <bits/stdc++.h>
using namespace std;

typedef unsigned long long u64;

u64 mulmod(u64 a, u64 b, u64 m) {
    return (unsigned __int128)a * b % m;
}

u64 powmod(u64 a, u64 e, u64 m) {
    u64 r = 1 % m;
    a %= m;
    while (e) {
        if (e & 1) r = mulmod(r, a, m);
        a = mulmod(a, a, m);
        e >>= 1;
    }
    return r;
}

int isPrime(u64 n) {
    static const u64 bases[12] = {2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37};
    if (n < 2) return 0;
    for (int i = 0; i < 12; i++)
        if (n % bases[i] == 0) return n == bases[i];
    u64 d = n - 1;
    int s = 0;
    while (!(d & 1)) d >>= 1, s++;
    for (int i = 0; i < 12; i++) {
        u64 x = powmod(bases[i], d, n);
        if (x == 1 || x == n - 1) continue;
        int good = 0;
        for (int j = 1; j < s && !good; j++) {
            x = mulmod(x, x, n);
            good = x == n - 1;
        }
        if (!good) return 0;
    }
    return 1;
}

u64 common(u64 a, u64 b) {
    while (b) {
        u64 t = a % b;
        a = b;
        b = t;
    }
    return a;
}

/* one proper divisor of a composite n */
u64 rho(u64 n) {
    if (!(n & 1)) return 2;
    for (u64 c = 1;; c++) {
        u64 x = 2, y = 2, ys = 2, q = 1, g = 1;
        for (u64 r = 1; g == 1; r <<= 1) {
            x = y;
            for (u64 i = 0; i < r; i++) y = (mulmod(y, y, n) + c) % n;
            for (u64 k = 0; k < r && g == 1; k += 128) {
                ys = y;
                for (u64 i = 0; i < 128 && i < r - k; i++) {
                    y = (mulmod(y, y, n) + c) % n;
                    q = mulmod(q, x > y ? x - y : y - x, n);
                }
                g = common(q, n);
            }
        }
        if (g == n) {
            do {
                ys = (mulmod(ys, ys, n) + c) % n;
                g = common(x > ys ? x - ys : ys - x, n);
            } while (g == 1);
        }
        if (g != n) return g;
    }
}

/* writes the prime factors of n, with repeats, into out; returns the new count */
int factorInto(u64 n, u64* out, int have) {
    if (n == 1) return have;
    if (isPrime(n)) {
        out[have] = n;
        return have + 1;
    }
    u64 d = rho(n);
    have = factorInto(d, out, have);
    return factorInto(n / d, out, have);
}

// Return {mu, lam} for the pots a^i mod n.
pair<long long, long long> colourLoop(long long a, long long order) {
    u64 n = order;
    u64 found[64];
    int have = factorInto(n, found, 0);
    sort(found, found + have);
    u64 rest = n, phi = 1;
    long long mu = 0;
    for (int i = 0; i < have;) {
        u64 p = found[i], power = 1;
        int e = 0;
        while (i < have && found[i] == p) i++, e++, power *= p;
        if (a % p == 0) {
            u64 x = a;
            int v = 0;
            while (v < e && x % p == 0) v++, x /= p;
            mu = max(mu, (long long)((e + v - 1) / v));
            rest /= power;
        } else {
            phi *= power / p * (p - 1);
        }
    }
    u64 primes[64];
    int count_ = factorInto(phi, primes, 0);
    u64 lam = phi;
    for (int i = 0; i < count_; i++) {
        if (powmod(a, lam / primes[i], rest) == 1 % rest) lam /= primes[i];  // viz: shrink
    }
    return {mu, (long long)lam};
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long a, n;
        cin >> a >> n;
        auto [mu, lam] = colourLoop(a, n);
        cout << mu << ' ' << lam << '\n';
    }
    return 0;
}
