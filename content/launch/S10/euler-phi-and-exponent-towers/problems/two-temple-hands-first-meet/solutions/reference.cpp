#include <bits/stdc++.h>
using namespace std;

static long long mulMod(long long x, long long y, long long mod) {
    return (long long)((__int128)x * y % mod);
}
static long long powMod(long long b, long long e, long long mod) {
    long long r = 1 % mod;
    b %= mod;
    while (e > 0) {
        if (e & 1) r = mulMod(r, b, mod);
        b = mulMod(b, b, mod);
        e >>= 1;
    }
    return r;
}
static vector<pair<long long, int>> primePowers(long long n) {
    vector<pair<long long, int>> found;
    for (long long p = 2; p * p <= n; p += (p == 2 ? 1 : 2)) {
        if (n % p) continue;
        int e = 0;
        while (n % p == 0) n /= p, e++;
        found.push_back({p, e});
    }
    if (n > 1) found.push_back({n, 1});
    return found;
}

long long firstMeet(long long m, long long a, long long b) {
    long long x = 1 % m, y = 1 % m;
    for (int t = 1; t <= 45; t++) {
        x = mulMod(x, a % m, m);
        y = mulMod(y, b % m, m);  // viz: tick
        if (x == y) return t;
    }
    long long rest = 1, phi = 1;
    for (auto [p, e] : primePowers(m)) {
        bool inA = a % p == 0, inB = b % p == 0;
        if (inA != inB) return -1;
        if (!inA) {
            long long power = 1;
            for (int j = 0; j < e; j++) power *= p;
            rest *= power;
            phi *= power / p * (p - 1);
        }
    }
    long long x0 = 1, x1 = 0, r0 = b % rest, r1 = rest;
    while (r1 != 0) {
        long long t = r0 / r1;
        r0 -= t * r1;
        swap(r0, r1);
        x0 -= t * x1;
        swap(x0, x1);
    }
    long long inverse = ((x0 % rest) + rest) % rest;
    long long ratio = mulMod(a % rest, inverse, rest);
    long long order = phi;
    for (auto [r, unused] : primePowers(phi))
        while (order % r == 0 && powMod(ratio, order / r, rest) == 1 % rest) order /= r;
    return order * (45 / order + 1);
}

int main() {
    int q;
    cin >> q;
    while (q--) {
        long long m, a, b;
        cin >> m >> a >> b;
        cout << firstMeet(m, a, b) << '\n';
    }
    return 0;
}
