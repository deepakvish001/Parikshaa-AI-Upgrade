#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

long long power(long long b, long long e) {
    long long r = 1;
    b %= MOD;
    while (e) {
        if (e & 1) r = r * b % MOD;
        b = b * b % MOD;
        e >>= 1;
    }
    return r;
}

// q[i] is {n, k}. Return one answer for each, modulo 1000000007.
vector<long long> lampRings(const vector<pair<long long, int>>& q) {
    vector<long long> answers;
    for (auto& [n, k] : q) {
        vector<long long> choose(k + 1, 0);
        choose[0] = 1;
        for (int row = 1; row <= k; row++)
            for (int j = row; j > 0; j--) choose[j] = (choose[j] + choose[j - 1]) % MOD;
        auto allUsed = [&](long long c) {
            long long s = 0;
            for (int j = 0; j <= k; j++) {
                long long term = choose[j] * power(k - j, c) % MOD;
                s = (s + (j % 2 ? MOD - term : term)) % MOD;
            }
            return s;
        };
        long long total = 0;
        for (long long d = 1; d * d <= n; d++) {
            if (n % d) continue;
            for (long long turn : {d, n / d}) {
                long long phi = turn, rest = turn;
                for (long long p = 2; p * p <= rest; p++) {
                    if (rest % p) continue;
                    phi -= phi / p;
                    while (rest % p == 0) rest /= p;
                }
                if (rest > 1) phi -= phi / rest;
                total = (total + phi % MOD * allUsed(n / turn)) % MOD;  // viz: turn
                if (d * d == n) break;
            }
        }
        if (n % 2) total = (total + n % MOD * allUsed((n + 1) / 2)) % MOD;  // viz: flip
        else total = (total + n / 2 % MOD * ((allUsed(n / 2 + 1) + allUsed(n / 2)) % MOD)) % MOD;  // viz: pair
        answers.push_back(total * power(2 * n, MOD - 2) % MOD);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    vector<pair<long long, int>> q(t);
    for (auto& p : q) cin >> p.first >> p.second;
    for (long long a : lampRings(q)) cout << a << '\n';
    return 0;
}
