#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

long long power_(long long b, long long e) {
    long long r = 1;
    for (b %= MOD; e; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

// The number of different messages modulo 1000000007.
long long ringCount(long long n, long long k) {
    vector<pair<long long, long long>> lengths{{1, 1}};  // (divisor L of n, phi(L))
    long long left = n;
    for (long long p = 2; left > 1; p++) {
        if (p * p > left) p = left;
        if (left % p) continue;
        size_t old = lengths.size();
        long long step = 1;
        while (left % p == 0) {
            left /= p;
            step *= p;
            for (size_t i = 0; i < old; i++)
                lengths.push_back({lengths[i].first * step, lengths[i].second * (step / p * (p - 1))});
        }
    }
    long long total = 0;
    for (auto& [length, phi] : lengths) {
        long long moves = phi % MOD * (std::gcd(length, k) % MOD) % MOD;
        total = (total + moves * power_(k, n / length)) % MOD;  // viz: add
    }
    return total * power_(n % MOD * (k % MOD) % MOD, MOD - 2) % MOD;
}

int main() {
    int q;
    cin >> q;
    while (q--) {
        long long n, k;
        cin >> n >> k;
        cout << ringCount(n, k) << '\n';
    }
    return 0;
}
