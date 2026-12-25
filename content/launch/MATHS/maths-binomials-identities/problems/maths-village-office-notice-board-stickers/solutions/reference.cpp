#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

// q holds {n, m, g}. Return one answer for each, modulo 1000000007.
vector<long long> boardPatterns(const vector<array<int, 3>>& q) {
    int top = 1;
    for (auto& a : q) top = std::max(top, a[0] * a[0] + 1);
    vector<long long> fact(top, 1), inv(top, 1);
    for (int i = 1; i < top; i++) fact[i] = fact[i - 1] * i % MOD;
    long long base = fact[top - 1], e = MOD - 2, r = 1;
    while (e) {
        if (e & 1) r = r * base % MOD;
        base = base * base % MOD;
        e >>= 1;
    }
    inv[top - 1] = r;
    for (int i = top - 1; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
    auto choose = [&](int a, int b) { return fact[a] * inv[b] % MOD * inv[a - b] % MOD; };
    vector<long long> answers;
    for (auto& [n, m, g] : q) {
        int cells = n * n, odd = n % 2;
        // fixed cells, cycle length, how many moves look like this
        vector<array<int, 3>> moves = {{cells, 1, 1}, {odd, 2, 1}, {odd, 4, 2}};
        if (g) {
            moves.push_back({n * odd, 2, 2});
            moves.push_back({n, 2, 2});
        }
        long long total = 0;
        for (auto& [f, len, times] : moves) {
            long long fixed = 0;
            if (f == cells) {
                fixed = choose(cells, m);
            } else {
                int rest = (cells - f) / len;
                for (int c = 0; c <= std::min(f, m); c++)
                    if ((m - c) % len == 0 && (m - c) / len <= rest)
                        fixed = (fixed + choose(f, c) * choose(rest, (m - c) / len)) % MOD;
            }
            total = (total + times * fixed) % MOD;  // viz: move
        }
        long long inverse = g ? 125000001 : 250000002;  // 1/8 and 1/4
        answers.push_back(total * inverse % MOD);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    vector<array<int, 3>> q(t);
    for (auto& a : q) cin >> a[0] >> a[1] >> a[2];
    for (long long a : boardPatterns(q)) cout << a << '\n';
    return 0;
}
