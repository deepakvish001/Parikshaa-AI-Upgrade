#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;

long long power(long long base, long long e) {
    long long r = 1;
    while (e > 0) {
        if (e & 1) r = r * base % MOD;
        base = base * base % MOD;
        e >>= 1;
    }
    return r;
}

// a[0..n-1] are the chances in percent. Return the expected pulls mod 998244353.
long long expectedPulls(int n, const vector<int>& a) {
    long long hundredth = power(100, MOD - 2);
    long long alive = 1, total = 0;
    for (int i = 0; i < n - 1; i++) {
        total = (total + alive) % MOD;  // viz: pull
        alive = alive * (100 - a[i]) % MOD * hundredth % MOD;
    }
    long long tail = 100 * power(a[n - 1], MOD - 2) % MOD;
    return (total + alive + alive * tail) % MOD;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << expectedPulls(n, a) << '\n';
    return 0;
}
