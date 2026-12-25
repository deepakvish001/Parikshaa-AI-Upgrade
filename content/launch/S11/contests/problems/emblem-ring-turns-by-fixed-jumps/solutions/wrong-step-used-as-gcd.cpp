#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

long long power(long long b, long long e) {
    long long r = 1;
    b %= MOD;
    while (e > 0) {
        if (e & 1) r = r * b % MOD;
        b = b * b % MOD;
        e >>= 1;
    }
    return r;
}

long long distinctBadges(long long n, long long s, long long k) {
    long long g = std::min(n, s), len = std::max(1LL, n / g);
    vector<pair<long long, long long>> divs = {{1, 1}};
    long long rest = len;
    for (long long p = 2; rest > 1; p++) {
        if (p * p > rest) p = rest;
        if (rest % p) continue;
        size_t old = divs.size();
        long long pw = 1;
        while (rest % p == 0) {
            rest /= p;
            pw *= p;
            for (size_t i = 0; i < old; i++) divs.push_back({divs[i].first * pw, divs[i].second * (pw / p) * (p - 1)});
        }
    }
    long long total = 0;
    for (auto& [e, phi] : divs) {
        total = (total + phi % MOD * power(k, g * (len / e))) % MOD;  // viz: add
    }
    return total * power(len, MOD - 2) % MOD;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n, s, k;
        cin >> n >> s >> k;
        cout << distinctBadges(n, s, k) << '\n';
    }
    return 0;
}
