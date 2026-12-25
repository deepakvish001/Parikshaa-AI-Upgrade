#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

vector<long long> fact, inverse_of;

void build(int limit) {
    fact.assign(limit + 1, 1);
    inverse_of.assign(limit + 1, 1);
    for (int i = 1; i <= limit; i++) {
        fact[i] = fact[i - 1] * i % MOD;  // viz: fact
    }
    long long result = 1, base = fact[limit];
    for (long long e = MOD - 2; e > 0; e >>= 1, base = base * base % MOD)
        if (e & 1) result = result * base % MOD;
    inverse_of[limit] = result;
    for (int i = limit; i > 0; i--) inverse_of[i - 1] = inverse_of[i] * i % MOD;
}

long long countOrders(int h, int p, int q) {
    if (q < h || h + p - q < 0) return 0;
    int steps = p + q;
    auto choose = [&](int k) {
        if (k < 0) return 0LL;
        return fact[steps] * inverse_of[k] % MOD * inverse_of[steps - k] % MOD;
    };
    return (choose(q - h) - choose(q - h - 1) + MOD) % MOD;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    vector<array<int, 3>> days(t);
    int limit = 0;
    for (auto& d : days) {
        cin >> d[0] >> d[1] >> d[2];
        limit = max(limit, d[1] + d[2]);
    }
    build(limit);
    for (auto& d : days) {
        cout << countOrders(d[0], d[1], d[2]) << '\n';  // viz: day
    }
    return 0;
}
