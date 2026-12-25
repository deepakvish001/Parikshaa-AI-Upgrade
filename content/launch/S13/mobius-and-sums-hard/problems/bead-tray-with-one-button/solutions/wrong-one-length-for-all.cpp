#include <bits/stdc++.h>
using namespace std;

const long long P = 1000000007;

long long power(long long b, long long e, long long mod) {
    long long r = 1 % mod;
    b %= mod;
    for (; e > 0; e >>= 1) {
        if (e & 1) r = r * b % mod;
        b = b * b % mod;
    }
    return r;
}

long long common(long long a, long long b) {
    while (b) {
        long long c = a % b;
        a = b;
        b = c;
    }
    return a;
}

// the prime powers of x as pairs (prime, exponent)
vector<pair<long long, int>> factorize(long long x) {
    vector<pair<long long, int>> out;
    for (long long p = 2; p * p <= x; p++) {
        if (x % p) continue;
        int e = 0;
        while (x % p == 0) x /= p, e++;
        out.push_back({p, e});
    }
    if (x > 1) out.push_back({x, 1});
    return out;
}

// the smallest t >= 1 with g^t = 1 modulo q, a power of the prime p
long long orderOf(long long g, long long p, long long q) {
    long long t = q / p * (p - 1);
    vector<long long> primes = {p};
    for (auto& f : factorize(p - 1)) primes.push_back(f.first);
    for (long long r : primes)
        while (t % r == 0 && power(g, t / r, q) == 1) t /= r;
    return t;
}

// Return the largest number of patterns with no two alike, modulo P.
long long countPatterns(long long m, long long g, long long k) {
    vector<pair<long long, long long>> groups = {{1, 1}};  // (order of g modulo d, phi(d))
    for (auto& [p, e] : factorize(m)) {
        vector<pair<long long, long long>> old = groups;
        long long q = 1;
        for (int i = 1; i <= e; i++) {
            q *= p;
            long long t = orderOf(g, p, q), h = q / p * (p - 1);
            for (auto& [r, f] : old) groups.push_back({r / common(r, t) * t, f * h});
        }
    }
    map<long long, long long> cycles;  // length: number of cycles of that length
    for (auto& [r, f] : groups) cycles[r] += f / r;
    long long R = cycles.rbegin()->first;
    cycles.clear();
    cycles[1] = 1;
    cycles[R] += (m - 1) / R;
    vector<pair<long long, long long>> turns = {{1, 1}};  // (f, phi(f)) for the divisors f of R
    for (auto& [p, e] : factorize(R)) {
        vector<pair<long long, long long>> old = turns;
        long long q = 1;
        for (int i = 1; i <= e; i++) {
            q *= p;
            for (auto& [f, h] : old) turns.push_back({f * q, h * (q / p * (p - 1))});
        }
    }
    sort(turns.begin(), turns.end());
    long long total = 0;
    for (auto& [f, ways] : turns) {
        long long e = R / f, parts = 0;
        for (auto& [r, many] : cycles) parts += many * common(r, e);
        total = (total + ways % P * power(k, parts, P)) % P;  // viz: presses
    }
    return total * power(R, P - 2, P) % P;
}

int main() {
    long long m, g, k;
    cin >> m >> g >> k;
    cout << countPatterns(m, g, k) << '\n';
    return 0;
}
