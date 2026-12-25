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

long long classD[20], classR[20], total_n;
int classes;

long long unionSize(int first, long long mod, long long y, int sign) {
    long long total = 0;
    for (int j = first; j < classes; j++) {
        long long d = classD[j], r = classR[j], lcmv = mod, z = y;
        if (mod % d == 0) {
            if (y % d != r) continue;
        } else {
            long long common = std::__gcd(mod, d);
            if ((r - y) % common) continue;
            long long part = d / common;
            long long diff = ((r - y) / common % part + part) % part;
            long long t = diff * inverse(mod / common, part) % part;
            lcmv = mod * part;
            z = y + mod * t;
        }
        total += sign * (total_n / lcmv);  // viz: merge
        total += unionSize(j + 1, lcmv, z, -sign);
    }
    return total;
}

long long bedsVisited(long long p, const vector<long long>& a, const vector<long long>& b) {
    vector<bool> seen(p, false);
    long long walked = 0;
    for (size_t i = 0; i < a.size(); i++) {
        long long x = b[i];
        do {
            if (!seen[x]) walked++;
            seen[x] = true;
            x = x * a[i] % p;
        } while (x != b[i]);
    }
    if (p > 1) return walked;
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
    classes = 0;
    total_n = n;
    for (size_t i = 0; i < a.size(); i++) {
        long long order = n;
        for (long long q : primes)
            while (order % q == 0 && power(a[i], order / q, p) == 1) order /= q;
        long long d = n / order;  // viz: nurse
        long long h = power(g, order, p), target = power(b[i], order, p);
        long long s = 1;
        while (s * s <= d) s++;
        unordered_map<long long, long long> table;
        long long value = 1 % p;
        for (long long j = 0; j < s; j++) {
            table.emplace(value, j);
            value = value * h % p;
        }
        long long back = power(value, p - 2, p), r = 0;
        while (!table.count(target)) {
            target = target * back % p;
            r += s;
        }
        classD[classes] = d;
        classR[classes] = (r + table[target]) % d;
        classes++;
    }
    return unionSize(0, 1, 0, 1);
}

int main() {
    long long p;
    int m;
    cin >> p >> m;
    vector<long long> a(m), b(m);
    for (int i = 0; i < m; i++) cin >> a[i] >> b[i];
    cout << bedsVisited(p, a, b) << '\n';
    return 0;
}
