#include <bits/stdc++.h>
using namespace std;

const long long M = 1000000007LL;
const int N = 400001;
long long fact[N], inv_[N];

long long power(long long b, long long e) {
    long long r = 1;
    while (e) {
        if (e & 1) r = r * b % M;
        b = b * b % M;
        e >>= 1;
    }
    return r;
}

long long choose(int n, int r) {
    if (r < 0 || r > n) return 0;
    return fact[n] * inv_[r] % M * inv_[n - r] % M;
}

// queries[t] = {a, b, d}. Return {squads, caps} for each.
vector<pair<long long, long long>> squadCounts(const vector<array<int, 3>>& queries) {
    fact[0] = 1;
    for (int i = 1; i < N; i++) fact[i] = fact[i - 1] * i % M;
    inv_[N - 1] = power(fact[N - 1], M - 2);
    for (int i = N - 1; i > 0; i--) inv_[i - 1] = inv_[i] * i % M;
    vector<pair<long long, long long>> answers;
    for (const auto& [a, b, d] : queries) {
        long long squads = 0, caps = 0;
        for (int x = 0; x <= a; x++) {
            long long ways = choose(a, x) * choose(b, x - d) % M;
            squads = (squads + ways) % M;
            caps = (caps + x * ways) % M;
        }
        answers.push_back({squads, caps});  // viz: merge
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<array<int, 3>> queries(q);
    for (auto& t : queries) cin >> t[0] >> t[1] >> t[2];
    for (const auto& [squads, caps] : squadCounts(queries)) cout << squads << ' ' << caps << '\n';
    return 0;
}
