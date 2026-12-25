#include <bits/stdc++.h>
using namespace std;

long long power(long long x, long long e, long long p) {
    long long r = 1 % p;
    for (x %= p; e; e >>= 1) {
        if (e & 1) r = r * x % p;
        x = x * x % p;
    }
    return r;
}

long long inverse(long long x, long long mod) {
    long long r0 = mod, r1 = x % mod, t0 = 0, t1 = 1;
    while (r1) {
        long long q = r0 / r1;
        long long r2 = r0 - q * r1, t2 = t0 - q * t1;
        r0 = r1; r1 = r2;
        t0 = t1; t1 = t2;
    }
    return (t0 % mod + mod) % mod;
}

vector<long long> secretCodes(long long p, long long k, long long m, long long a, long long b) {
    if (a == 0 || b == 0) {
        if (a == 0 && b == 0) return {0};
        return {};
    }
    vector<long long> slow;
    for (long long x = 1; x < p; x++)
        if (power(x, k, p) == a && power(x, m, p) == b) slow.push_back(x);
    if (p > 1) return slow;
    long long n = p - 1, rest = n;
    vector<long long> primes;
    for (long long f = 2; f * f <= rest; f++) {
        if (rest % f) continue;
        primes.push_back(f);
        while (rest % f == 0) rest /= f;
    }
    if (rest > 1) primes.push_back(rest);
    long long g = 1;
    while (true) {
        bool ok = true;
        for (long long q : primes) ok = ok && power(g, n / q, p) != 1;
        if (ok) break;
        g++;
    }
    long long s = 1;
    while (s * s <= n) s++;
    unordered_map<long long, long long> table;
    table.reserve(s * 2);
    long long value = 1 % p;
    for (long long j = 0; j < s; j++) {
        table.emplace(value, j);  // viz: baby
        value = value * g % p;
    }
    long long back = power(value, p - 2, p);
    long long y = 0, mod = 1;
    long long powers[2] = {k, m}, stamps[2] = {a, b};
    for (int side = 0; side < 2; side++) {
        long long target = stamps[side], u = 0;
        for (long long i = 0; i <= s; i++) {
            auto it = table.find(target);
            if (it != table.end()) {
                u = i * s + it->second;
                break;
            }
            target = target * back % p;
        }
        long long c = powers[side] % n, d = std::__gcd(c, n);
        if (u % d) return {};
        long long nn = n / d;
        long long part = nn > 1 ? u / d * inverse(c / d, nn) % nn : 0;
        long long common = std::__gcd(mod, nn);
        if ((part - y) % common) return {};
        long long step = nn / common;
        long long diff = ((part - y) / common % step + step) % step;
        long long t = step > 1 ? diff * inverse(mod / common, step) % step : 0;
        y += mod * t;
        mod *= step;
    }
    long long x = power(g, y, p), jump = power(g, mod, p);
    vector<long long> codes;
    for (long long i = 0; i < n / mod; i++) {
        codes.push_back(x);  // viz: code
        x = x * jump % p;
    }
    sort(codes.begin(), codes.end());
    return codes;
}

int main() {
    long long p, k, m, a, b;
    cin >> p >> k >> m >> a >> b;
    vector<long long> codes = secretCodes(p, k, m, a, b);
    cout << codes.size() << '\n';
    for (size_t i = 0; i < codes.size(); i++) cout << (i ? " " : "") << codes[i];
    if (!codes.empty()) cout << '\n';
    return 0;
}
