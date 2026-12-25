#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

// Levels 0..h, start s, end e, n moves of +1 or -1. Return the count mod 1000000007.
long long countDays(int n, int h, int s, int e) {
    vector<long long> fact(n + 1, 1), inverse(n + 1, 1);
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
    long long base = fact[n], power = MOD - 2, result = 1;
    while (power) {
        if (power & 1) result = result * base % MOD;
        base = base * base % MOD;
        power >>= 1;
    }
    inverse[n] = result;
    for (int i = n; i > 0; i--) inverse[i - 1] = inverse[i] * i % MOD;
    auto band = [&](int low, int high) -> long long {
        if (!(low <= s && s <= high && low <= e && e <= high)) return 0;
        long long a = s - low, b = e - low, period = 2LL * (high - low + 2), total = 0;
        for (int turn = 0; turn < 2; turn++) {
            long long shift = turn == 0 ? b - a : b + a + 2;
            for (long long move = ((shift + n) % period + period) % period - n; move <= n; move += period) {
                if ((n + move) & 1) continue;
                long long up = (n + move) / 2;
                long long ways = inverse[up] * inverse[n - up] % MOD;
                total = (total + (turn == 0 ? ways : MOD - ways)) % MOD;
            }
        }
        return total * fact[n] % MOD;
    };
    long long answer = band(0, h);  // viz: band
    answer += MOD - band(1, h);
    answer += MOD - band(0, h - 1);
    answer += band(1, h - 1);
    return answer % MOD;
}

int main() {
    int n, h, s, e;
    cin >> n >> h >> s >> e;
    cout << countDays(n, h, s, e) << '\n';
    return 0;
}
