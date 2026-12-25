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

long long countRounds(long long m, long long a) {
    long long rest = m;
    for (long long g = __gcd(rest, a); g > 1; g = __gcd(rest, a)) rest /= g;
    vector<pair<long long, long long>> pairs = {{1, 1}};
    for (auto [p, e] : primePowers(rest)) {
        long long order = p - 1;
        for (auto [r, unused] : primePowers(p - 1))
            while (order % r == 0 && powMod(a, order / r, p) == 1) order /= r;
        vector<pair<long long, long long>> more;
        long long power = p, phi = p - 1;
        for (int j = 0; j < e; j++) {
            if (powMod(a, order, power) != 1) order *= p;
            for (auto [f, o] : pairs) more.push_back({f * phi, o / __gcd(o, order) * order});
            if (j + 1 < e) power *= p, phi *= p;
        }
        pairs.insert(pairs.end(), more.begin(), more.end());
    }
    long long total = 0;
    for (auto [phi, order] : pairs) {
        total += phi / order;  // viz: add
    }
    return total;
}

int main() {
    int q;
    cin >> q;
    while (q--) {
        long long m, a;
        cin >> m >> a;
        cout << countRounds(m, a) << '\n';
    }
    return 0;
}
