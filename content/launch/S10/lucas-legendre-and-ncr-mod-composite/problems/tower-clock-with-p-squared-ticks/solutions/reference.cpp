#include <bits/stdc++.h>
using namespace std;

long long power(long long x, long long e, long long m) {
    long long r = 1;
    for (x %= m; e > 0; e >>= 1, x = x * x % m)
        if (e & 1) r = r * x % m;
    return r;
}

// Return {hour, minute} for each query {n, k}.
vector<pair<int, int>> clockReadings(long long p, const vector<pair<long long, long long>>& queries) {
    long long mod = p * p;
    vector<long long> fact(p, 1), harmonic(p, 0), inverse(p, 1);
    for (long long i = 1; i < p; i++) {
        if (i > 1) inverse[i] = (p - p / i) * inverse[p % i] % p;
        fact[i] = fact[i - 1] * i % mod;
        harmonic[i] = (harmonic[i - 1] + inverse[i]) % p;
    }
    vector<pair<int, int>> answers;
    for (auto [n, k] : queries) {
        long long args[3] = {n, k, n - k}, unit[3], blocks[3];
        for (int s = 0; s < 3; s++) {
            long long m = args[s], u = 1, total = 0;
            while (m) {
                long long q = m / p, r = m % p;
                u = u * fact[r] % mod * ((1 + q % p * p * harmonic[r]) % mod) % mod;
                total += q;
                m = q;
            }
            unit[s] = u, blocks[s] = total;
        }
        long long v = blocks[0] - blocks[1] - blocks[2];  // viz: ask
        long long value = 0;
        if (v < 2) {
            long long below = unit[1] * unit[2] % mod;
            long long u = unit[0] * power(below, p * (p - 1) - 1, mod) % mod;
            u = u * power(fact[p - 1], v, mod) % mod;
            value = u * (v ? p : 1) % mod;
        }
        answers.push_back({(int)(value / p), (int)(value % p)});
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long p, t;
    cin >> p >> t;
    vector<pair<long long, long long>> queries(t);
    for (auto& query : queries) cin >> query.first >> query.second;
    for (auto [hour, minute] : clockReadings(p, queries)) cout << hour << ' ' << minute << '\n';
    return 0;
}
