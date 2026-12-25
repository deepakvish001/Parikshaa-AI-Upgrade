#include <bits/stdc++.h>
using namespace std;

long long countMelodies(int m, int L, const vector<int>& banned) {
    const long long MOD = 1000000007;
    vector<int> mu(m + 1, 0);
    mu[1] = 1;
    for (int d = 1; d <= m; d++)
        for (int x = 2 * d; x <= m; x += d) mu[x] -= mu[d];
    vector<char> ok(m + 1, 1);
    ok[0] = 0;
    for (int x : banned) ok[x] = 0;
    vector<long long> ways(ok.begin(), ok.end());
    for (int s = 1; s < L; s++) {
        vector<long long> next(m + 1, 0);
        for (int d = 1; d <= m; d++) {
            bool prime = d > 1;
            for (int q = 2; q * q <= d; q++)
                if (d % q == 0) prime = false;
            if (d > 1 && !prime) continue;
            long long value = 0;
            for (int x = d; x <= m; x += d) value += ways[x];
            value = (value % MOD) * mu[d];  // viz: divisor
            for (int x = d; x <= m; x += d) next[x] += value;
        }
        for (int x = 1; x <= m; x++) ways[x] = ok[x] ? (next[x] % MOD + MOD) % MOD : 0;  // viz: step
    }
    long long total = 0;
    for (long long v : ways) total = (total + v) % MOD;
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, L, b;
    cin >> m >> L >> b;
    vector<int> banned(b);
    for (int& x : banned) cin >> x;
    cout << countMelodies(m, L, banned) << '\n';
    return 0;
}
