#include <bits/stdc++.h>
using namespace std;

long long countJingles(long long n, long long k, long long p, long long q) {
    const long long mod = 1000000007;
    auto power = [&](long long b, long long e) {
        long long r = 1;
        while (e > 0) {
            if (e & 1) r = r * b % mod;
            b = b * b % mod;
            e >>= 1;
        }
        return r;
    };
    int s = p + q;
    vector<long long> inverse(s + 2, 1);
    for (int i = 2; i <= s + 1; i++) inverse[i] = (mod - mod / i) * inverse[mod % i] % mod;
    long long before = 0, coef = 1, total = 0;
    for (int j = 0; j <= s; j++) {
        long long base = ((k - 2 * j) % mod + mod) % mod;
        total = (total + coef * power(base, n % mod)) % mod;  // viz: term
        long long after = ((p - q) * coef - (s - j + 1) * before) % mod;
        after = (after + mod) % mod * inverse[j + 1] % mod;
        before = coef;
        coef = after;  // viz: next
    }
    return total * power((mod + 1) / 2, s) % mod;
}

int main() {
    long long n, k, p, q;
    cin >> n >> k >> p >> q;
    cout << countJingles(n, k, p, q) << '\n';
    return 0;
}
