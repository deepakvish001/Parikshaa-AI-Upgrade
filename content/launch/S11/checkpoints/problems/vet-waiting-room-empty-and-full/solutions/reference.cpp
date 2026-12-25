#include <bits/stdc++.h>
using namespace std;

const long long M = 1000000007;

long long power(long long b, long long e) {
    long long r = 1;
    while (e > 0) {
        if (e & 1) r = r * b % M;
        b = b * b % M;
        e >>= 1;
    }
    return r;
}

long long countMornings(int c, int s, int a, int d) {
    int n = a + d;
    vector<long long> fact(n + 1, 1), inv(n + 1, 1);
    for (int i = 2; i <= n; i++) fact[i] = fact[i - 1] * i % M;
    inv[n] = power(fact[n], M - 2);
    for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % M;
    auto every = [&](long long start, long long m) {
        long long total = 0;
        for (long long u = ((start % m) + m) % m; u <= n; u += m) total = (total + inv[u] * inv[n - u]) % M;
        return total * fact[n] % M;
    };
    auto paths = [&](int lo, int hi) -> long long {
        int end = s + a - d;
        if (s < lo || s > hi || end < lo || end > hi) return 0;
        long long m = hi - lo + 2;
        return (every(a, m) - every(d - 1 - (s - lo), m) + M) % M;
    };
    int walls[4][3] = {{0, c, 1}, {1, c, -1}, {0, c - 1, -1}, {1, c - 1, 1}};
    long long got[4];
    long long total = 0;
    for (int k = 0; k < 4; k++) {
        got[k] = walls[k][2] * paths(walls[k][0], walls[k][1]);  // viz: strip
        total = (total + got[k] + M) % M;
    }
    return total;
}

int main() {
    int c, s, a, d;
    cin >> c >> s >> a >> d;
    cout << countMornings(c, s, a, d) << '\n';
    return 0;
}
