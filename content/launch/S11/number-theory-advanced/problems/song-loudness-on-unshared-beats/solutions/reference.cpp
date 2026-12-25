#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;

long long power(long long b, long long e) {
    long long r = 1;
    for (b %= MOD; e; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

// Return the sum of i^k over 1 <= i <= n with gcd(i, m) = 1, modulo 998244353.
long long totalLoudness(long long n, long long m, int k) {
    int top = k + 1;
    vector<long long> value(top + 1, 0), inverse(top + 1), weight(top + 1), after(top + 2, 1);
    for (int i = 1; i <= top; i++) value[i] = (value[i - 1] + power(i, k)) % MOD;
    long long fact = 1;
    for (int i = 2; i <= top; i++) fact = fact * i % MOD;
    inverse[top] = power(fact, MOD - 2);
    for (int i = top; i > 0; i--) inverse[i - 1] = inverse[i] * i % MOD;
    for (int i = 0; i <= top; i++) {
        weight[i] = value[i] * inverse[i] % MOD * inverse[top - i] % MOD;
        if ((top - i) % 2) weight[i] = (MOD - weight[i]) % MOD;
    }
    auto powerSum = [&](long long x) {
        x %= MOD;
        for (int i = top; i >= 0; i--) after[i] = after[i + 1] * ((x - i + MOD) % MOD) % MOD;
        long long before = 1, result = 0;
        for (int i = 0; i <= top; i++) {
            result = (result + weight[i] * before % MOD * after[i + 1]) % MOD;
            before = before * ((x - i + MOD) % MOD) % MOD;
        }
        return result;
    };
    vector<pair<long long, int>> terms = {{1, 1}};
    long long rest = m;
    for (long long p = 2; rest > 1; p++) {
        if (p * p > rest) p = rest;
        if (rest % p) continue;
        while (rest % p == 0) rest /= p;
        for (int i = 0, old = terms.size(); i < old; i++) terms.push_back({terms[i].first * p, -terms[i].second});
    }
    long long total = 0;
    for (auto [d, sign] : terms) {
        total = (total + sign * power(d, k) * powerSum(n / d) % MOD + MOD) % MOD;  // viz: term
    }
    return total;
}

int main() {
    long long n, m;
    int k;
    cin >> n >> m >> k;
    cout << totalLoudness(n, m, k) << '\n';
    return 0;
}
