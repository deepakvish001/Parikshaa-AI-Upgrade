#include <bits/stdc++.h>
using namespace std;

long long powmod(long long base, long long e, long long mod) {
    long long result = 1 % mod;
    base %= mod;
    while (e > 0) {
        if (e & 1) result = (long long)((__int128)result * base % mod);
        base = (long long)((__int128)base * base % mod);
        e >>= 1;
    }
    return result;
}
vector<pair<long long, int>> primePowers(long long v) {
    vector<pair<long long, int>> found;
    for (long long d = 2; d * d <= v; d++) {
        if (v % d) continue;
        int e = 0;
        while (v % d == 0) v /= d, e++;
        found.push_back({d, e});
    }
    if (v > 1) found.push_back({v, 1});
    return found;
}

// Stirring turns x into a*x mod m, gcd(a, m) = 1. Return the number of loops of length at most t.
long long shortLoops(long long m, long long a, long long t) {
    vector<array<long long, 3>> groups{{1, 1, 1}};
    for (auto [p, e] : primePowers(m)) {
        long long order = p - 1;
        for (auto [q, unused] : primePowers(p - 1))
            while (order % q == 0 && powmod(a, order / q, p) == 1) order /= q;
        auto more = groups;
        long long power = 1;
        for (int j = 0; j < e; j++) {
            power *= p;
            while (powmod(a, order, power) != 1 % power) order *= p;
            long long phi = power / p * (p - 1);
            for (auto [d, f, k] : groups)
                more.push_back({d * power, f * phi, k / __gcd(k, order) * order});  // viz: group
        }
        groups = more;
    }
    long long total = 0;
    for (auto [d, f, k] : groups)
        if (k <= t) total += f / k;  // viz: add
    return total;
}

int main() {
    long long m, a, t;
    cin >> m >> a >> t;
    cout << shortLoops(m, a, t) << '\n';
    return 0;
}
