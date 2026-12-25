#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

long long countSwaps(int n, int limit) {
    int L = min(limit, 2);
    vector<long long> inverse(n + 1, 1), share(n + 1, 0);
    for (int i = 2; i <= n; i++) inverse[i] = MOD - (MOD / i) * inverse[MOD % i] % MOD;
    share[0] = 1;
    long long running = 0, factorial = 1;
    for (int m = 1; m <= n; m++) {
        if (m >= L) running = (running + share[m - L]) % MOD;
        share[m] = running * inverse[m] % MOD;  // viz: size
        factorial = factorial * m % MOD;
    }
    return share[n] * factorial % MOD;
}

int main() {
    int n, L;
    cin >> n >> L;
    cout << countSwaps(n, L) << '\n';
    return 0;
}
