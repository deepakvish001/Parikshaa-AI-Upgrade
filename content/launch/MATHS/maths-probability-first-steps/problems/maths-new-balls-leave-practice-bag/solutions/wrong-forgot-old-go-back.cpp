#include <bits/stdc++.h>
using namespace std;

const long long M = 998244353;

long long power(long long base, long long exp) {
    long long result = 1;
    while (exp > 0) {
        if (exp & 1) result = result * base % M;
        base = base * base % M;
        exp >>= 1;
    }
    return result;
}

// Return the chance of exactly s new balls out after k draws, modulo M.
long long newBallChance(int n, int r, int k, int s) {
    if (s > k) return 0;
    vector<long long> stay(s + 1), take(s + 1), dp(s + 1, 0);
    for (int x = 0; x <= s; x++) {
        long long inverse = power(n - x, M - 2);
        stay[x] = (n - r - 1 + M) % M * inverse % M;
        take[x] = (r - x) * inverse % M;
    }
    dp[0] = 1;
    for (int draw = 0; draw < k; draw++) {
        for (int x = std::min(s, draw + 1); x > 0; x--) {
            dp[x] = (dp[x] * stay[x] + dp[x - 1] * take[x - 1]) % M;  // viz: move
        }
        dp[0] = dp[0] * stay[0] % M;  // viz: zero
    }
    return dp[s];
}

int main() {
    int n, r, k, s;
    cin >> n >> r >> k >> s;
    cout << newBallChance(n, r, k, s) << '\n';
    return 0;
}
