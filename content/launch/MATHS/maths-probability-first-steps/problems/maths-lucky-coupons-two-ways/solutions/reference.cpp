#include <bits/stdc++.h>
using namespace std;

const long long M = 998244353;

const int LIMIT = 200000;
long long fact[LIMIT + 1], inv[LIMIT + 1];

long long power(long long b, long long e) {
    long long r = 1;
    b %= M;
    while (e > 0) {
        if (e & 1) r = r * b % M;
        b = b * b % M;
        e >>= 1;
    }
    return r;
}

long long choose(int a, int b) {
    if (b < 0 || b > a) return 0;
    return fact[a] * inv[b] % M * inv[a - b] % M;
}

void build() {
    fact[0] = 1;
    for (int i = 1; i <= LIMIT; i++) fact[i] = fact[i - 1] * i % M;
    inv[LIMIT] = power(fact[LIMIT], M - 2);
    for (int i = LIMIT; i > 0; i--) inv[i - 1] = inv[i] * i % M;
}
// Each query is {n, g, k, j}. Return {putBack, keep} modulo M for each.
vector<pair<long long, long long>> couponChances(const vector<array<int, 4>>& queries) {
    build();
    vector<pair<long long, long long>> result;
    for (auto [n, g, k, j] : queries) {
        long long one = power(n, M - 2);
        long long back = choose(k, j) * power(g * one % M, j) % M * power((n - g) * one % M, k - j) % M;  // viz: back
        long long ways = choose(g, j) * choose(n - g, k - j) % M;
        long long total = choose(n, k);
        long long keep = ways * power(total, M - 2) % M;  // viz: keep
        result.push_back({back, keep});
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<array<int, 4>> queries(q);
    for (auto& a : queries) cin >> a[0] >> a[1] >> a[2] >> a[3];
    for (auto [back, keep] : couponChances(queries)) cout << back << ' ' << keep << '\n';
    return 0;
}
