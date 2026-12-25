#include <bits/stdc++.h>
using namespace std;

long long countChoices(const vector<int>& p) {
    const long long MOD = 1000000007LL;
    int n = p.size();
    vector<long long> inverse(n + 1, 1), share(n + 1, 1), b(n + 1, 0);
    long long factorial = 1;
    for (int i = 2; i <= n; i++) {
        factorial = factorial * i % MOD;
        inverse[i] = (MOD - (MOD / i) * inverse[MOD % i] % MOD) % MOD;
        share[i] = share[i - 1] * inverse[i] % MOD;
    }
    b[0] = 1;
    for (int k = 1; k <= n; k++) {
        long long u = (MOD - p[n - k] % MOD) % MOD;
        long long power = 1, part = 0;
        for (int m = 1; m <= k; m++) {
            power = power * u % MOD;
            part = (part + power * share[m] % MOD * b[k - m]) % MOD;  // viz: term
        }
        b[k] = (MOD - part) % MOD;
    }
    return b[n] * factorial % MOD;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> p(n);
    for (int& x : p) cin >> x;
    cout << countChoices(p) << '\n';
    return 0;
}
