#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

long long countClimbs(int n, int a, int b, int h) {
    if (max(a, b) > h || ((n + b - a) & 1)) return 0;
    vector<long long> inverse(n + 2, 1), row(n + 1, 1);
    for (int i = 2; i <= n; i++) inverse[i] = MOD - MOD / i * inverse[MOD % i] % MOD;
    for (int j = 1; j <= n; j++) row[j] = row[j - 1] * (n - j + 1) % MOD * inverse[j] % MOD;
    auto take = [&](long long start, long long period) {
        long long value = 0;
        for (long long j = (start % period + period) % period; j <= n; j += period) value += row[j];  // viz: take
        return value % MOD;
    };
    auto capped = [&](int top) -> long long {
        if (max(a, b) > top) return 0;
        auto at = [&](long long j) { return j >= 0 && j <= n ? row[j] : 0LL; };
        return at((n + b - a) / 2) - at((n + (long long)a + b + 2) / 2) - at((n + b + a) / 2 - top - 1);
    };
    return ((capped(h) - capped(h - 1)) % MOD + MOD) % MOD;
}

int main() {
    int n, a, b, h;
    cin >> n >> a >> b >> h;
    cout << countClimbs(n, a, b, h) << '\n';
    return 0;
}
