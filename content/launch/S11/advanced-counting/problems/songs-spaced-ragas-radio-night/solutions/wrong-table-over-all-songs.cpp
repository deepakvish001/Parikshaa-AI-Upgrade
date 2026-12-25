#include <bits/stdc++.h>
using namespace std;

// n songs, k groups, any d songs in a row differ. Return the number of plans modulo 1000000007.
long long countPlans(long long n, long long k, long long d) {
    const long long mod = 1000000007LL;
    if (k > n) return 0;
    if (n < d) return k == n ? 1 : 0;
    if (k < d) return 0;
    auto power = [&](long long b, long long e) {
        long long r = 1;
        while (e > 0) {
            if (e & 1) r = r * b % mod;
            b = b * b % mod;
            e >>= 1;
        }
        return r;
    };
    long long size = n - d + 1;
    int groups = (int)(k - d + 1);
    vector<long long> row(groups + 1, 0);
    row[0] = 1;
    for (long long s = 1; s <= size; s++) {
        for (int g = groups; g >= 1; g--) row[g] = (g * row[g] + row[g - 1]) % mod;
        row[0] = 0;
    }
    if (size > 0) return row[groups];
    vector<long long> fact(groups + 1, 1), inv(groups + 1, 1);
    for (int i = 1; i <= groups; i++) fact[i] = fact[i - 1] * i % mod;
    inv[groups] = power(fact[groups], mod - 2);
    for (int i = groups; i >= 1; i--) inv[i - 1] = inv[i] * i % mod;
    long long total = 0;
    for (int i = 0; i <= groups; i++) {
        long long term = inv[i] * inv[groups - i] % mod * power(groups - i, size) % mod;
        total = (i % 2 ? total - term + mod : total + term) % mod;  // viz: term
    }
    return total;
}

int main() {
    long long n, k, d;
    cin >> n >> k >> d;
    cout << countPlans(n, k, d) << '\n';
    return 0;
}
