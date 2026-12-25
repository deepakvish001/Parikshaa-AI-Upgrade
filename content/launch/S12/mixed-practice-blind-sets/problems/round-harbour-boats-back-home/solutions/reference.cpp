#include <bits/stdc++.h>
using namespace std;

vector<pair<long long, int>> primesOf(long long x) {
    vector<pair<long long, int>> found;
    for (long long p = 2; p * p <= x; p += p == 2 ? 1 : 2) {
        int k = 0;
        while (x % p == 0) {
            x /= p;
            k++;
        }
        if (k) found.push_back({p, k});
    }
    if (x > 1) found.push_back({x, 1});
    return found;
}

long long times(long long x, long long y, long long m) {
    return ((x * (y >> 20) % m << 20) + x * (y & 0xFFFFF)) % m;
}

long long power(long long base, long long e, long long m) {
    long long result = 1 % m;
    base %= m;
    for (; e > 0; e >>= 1) {
        if (e & 1) result = times(result, base, m);
        base = times(base, base, m);
    }
    return result;
}
// Return the number of lamps over D evenings modulo 1000000007.
long long luckyTotal(long long n, long long a, long long D) {
    const long long mod = 1000000007;
    vector<pair<long long, long long>> parts = {{1, 1}};
    for (auto [p, k] : primesOf(n)) {
        long long order = p - 1;
        for (auto [q, unused] : primesOf(p - 1))
            while (order % q == 0 && power(a, order / q, p) == 1) order /= q;
        long long block = 1;
        vector<pair<long long, long long>> more;
        for (int j = 0; j < k; j++) {
            block *= p;
            while (power(a, order, block) != 1 % block) order *= p;
            long long phi = block - block / p;
            for (auto [o, f] : parts) more.push_back({o / __gcd(o, order) * order, f * phi});
        }
        parts.insert(parts.end(), more.begin(), more.end());
    }
    long long total = 0;
    for (auto [order, phi] : parts) {
        total = (total + (phi % mod) * ((D / order) % mod)) % mod;  // viz: divisor
    }
    return total;
}

int main() {
    long long n, a, D;
    cin >> n >> a >> D;
    cout << luckyTotal(n, a, D) << '\n';
    return 0;
}
