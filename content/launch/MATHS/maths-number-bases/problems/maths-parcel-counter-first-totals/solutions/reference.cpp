#include <bits/stdc++.h>
using namespace std;

// Each query is {b, c, K}. Return the sums modulo 1000000007.
vector<long long> firstTotals(const vector<array<long long, 3>>& queries) {
    const long long mod = 1000000007LL;
    vector<long long> res;
    for (const auto& [b, c, k] : queries) {
        long long m = c + 1, numbers = k + 1, worth = 1, total = 0;
        for (long long p = 1; p <= k; p *= m) {
            long long full = numbers / (p * m);
            long long rem = numbers % (p * m);
            long long q = rem / p;
            long long digits = (full % mod) * (p % mod) % mod * (m * (m - 1) / 2) % mod;
            digits = (digits + (p % mod) * (q * (q - 1) / 2) + (rem % p % mod) * q) % mod;
            total = (total + digits * worth) % mod;  // viz: place
            worth = worth * b % mod;
        }
        res.push_back(total);
    }
    return res;
}

int main() {
    int t;
    cin >> t;
    vector<array<long long, 3>> queries(t);
    for (auto& x : queries) cin >> x[0] >> x[1] >> x[2];
    for (long long v : firstTotals(queries)) cout << v << '\n';
    return 0;
}
