#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

long long power(long long base, long long e) {
    long long result = 1;
    for (; e > 0; e >>= 1, base = base * base % MOD)
        if (e & 1) result = result * base % MOD;
    return result;
}

long long countPlacements(int n, int m, int r) {
    vector<long long> fact(n + 1, 1), inverse(n + 1, 1);
    for (int i = 1; i <= n; i++) {
        fact[i] = fact[i - 1] * i % MOD;  // viz: fact
    }
    inverse[n] = power(fact[n], MOD - 2);
    for (int i = n; i > 0; i--) inverse[i - 1] = inverse[i] * i % MOD;
    auto choose = [&](int a, int b) {
        return fact[a] * inverse[b] % MOD * inverse[a - b] % MOD;
    };
    int old = min(m, n - r);
    long long total = 0;
    for (int j = 0; j <= old; j++) {
        long long ways = choose(old, j) * fact[n - r - j] % MOD;
        total = (total + (j % 2 == 0 ? ways : MOD - ways)) % MOD;  // viz: term
    }
    return total * choose(m, r) % MOD;
}

int main() {
    int n, m, r;
    cin >> n >> m >> r;
    cout << countPlacements(n, m, r) << '\n';
    return 0;
}
