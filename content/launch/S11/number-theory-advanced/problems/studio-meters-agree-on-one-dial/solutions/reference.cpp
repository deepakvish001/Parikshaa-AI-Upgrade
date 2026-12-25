#include <bits/stdc++.h>
using namespace std;

long long power_mod(long long b, long long e, long long p) {
    long long r = 1 % p;
    for (b %= p; e; e >>= 1, b = b * b % p)
        if (e & 1) r = r * b % p;
    return r;
}

// meters holds (k, v): x^k mod p must be v. Return the smallest x, or -1.
long long smallestDial(long long p, const vector<pair<long long, long long>>& meters) {
    long long g = p - 1, c = 1;
    for (auto [k, v] : meters) {
        while (k) {
            long long left = c * power_mod(power_mod(v, g / k, p), p - 2, p) % p;
            long long nk = g % k;
            g = k;
            c = v;
            k = nk;
            v = left;
        }
        if (v != 1) return -1;  // viz: merge
    }
    if (g * g >= p - 1) {
        for (long long x = 1; x < p; x++)
            if (power_mod(x, g, p) == c) return x;  // viz: found
    }
    vector<long long> primes;
    long long rest = p - 1;
    for (long long d = 2; d * d <= rest; d++) {
        if (rest % d == 0) {
            primes.push_back(d);
            while (rest % d == 0) rest /= d;
        }
    }
    if (rest > 1) primes.push_back(rest);
    long long root = 1;
    while (true) {
        bool good = true;
        for (long long f : primes)
            if (power_mod(root, (p - 1) / f, p) == 1) good = false;
        if (good) break;
        root++;
    }
    long long order = (p - 1) / g, base = power_mod(root, g, p);
    long long m = (long long)sqrt((double)order) + 1;
    unordered_map<long long, long long> table;
    table.reserve(2 * m);
    long long value = 1;
    for (long long j = 0; j < m; j++) {
        table.emplace(value, j);
        value = value * base % p;
    }
    long long jump = power_mod(value, p - 2, p);
    value = c;
    long long i = 0;
    while (i < m && !table.count(value)) {
        value = value * jump % p;
        i++;
    }
    long long x = power_mod(root, i * m + table[value], p);
    long long turn = power_mod(root, order, p), best = x;
    for (long long t = 0; t < g; t++) {
        if (x < best) best = x;
        x = x * turn % p;  // viz: walk
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long p;
    int n;
    cin >> p >> n;
    vector<pair<long long, long long>> meters(n);
    for (auto& [k, v] : meters) cin >> k >> v;
    cout << smallestDial(p, meters) << '\n';
    return 0;
}
