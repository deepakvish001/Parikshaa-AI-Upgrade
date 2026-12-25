#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;
vector<long long> fact, inv;

long long power(long long b, long long e) {
    long long r = 1;
    while (e > 0) {
        if (e & 1) r = r * b % MOD;
        b = b * b % MOD;
        e >>= 1;
    }
    return r;
}

long long ways(int r, int c, int x, int y) {
    if (x < r || y < c) return 0;
    int down = x - r, right = y - c;
    return fact[down + right] * inv[down] % MOD * inv[right] % MOD;
}

// Return the number of routes (modulo MOD) for every day {r1, c1, r2, c2}.
vector<long long> cartRoutes(int h, int w, const vector<array<int, 4>>& days) {
    int n = h + w;
    fact.assign(n + 1, 1);
    inv.assign(n + 1, 1);
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
    inv[n] = power(fact[n], MOD - 2);
    for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
    long long total = ways(1, 1, h, w);
    vector<long long> answer;
    for (const auto& d : days) {
        int r1 = d[0], c1 = d[1], r2 = d[2], c2 = d[3];
        long long viaA = ways(1, 1, r1, c1) * ways(r1, c1, h, w) % MOD;  // viz: a
        long long result = (total - viaA + MOD) % MOD;
        if (r1 != r2 || c1 != c2) {
            long long viaB = ways(1, 1, r2, c2) * ways(r2, c2, h, w) % MOD;
            long long ab = ways(1, 1, r1, c1) * ways(r1, c1, r2, c2) % MOD * ways(r2, c2, h, w) % MOD;
            long long ba = ways(1, 1, r2, c2) * ways(r2, c2, r1, c1) % MOD * ways(r1, c1, h, w) % MOD;
            result = (result - viaB + MOD + ab + ba) % MOD;  // viz: b
        }
        answer.push_back(result);  // viz: put
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int h, w, q;
    cin >> h >> w >> q;
    vector<array<int, 4>> days(q);
    for (auto& d : days)
        for (int& x : d) cin >> x;
    for (long long v : cartRoutes(h, w, days)) cout << v << ' ';
    cout << '\n';
    return 0;
}
