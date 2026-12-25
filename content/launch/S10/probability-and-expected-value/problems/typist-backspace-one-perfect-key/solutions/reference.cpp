#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;

// Return the n expected times modulo 998244353.
vector<long long> timesWithPractice(int n, const vector<int>& a) {
    vector<long long> inv(101, 1);
    for (int x = 2; x <= 100; x++) inv[x] = (MOD - (MOD / x) * inv[MOD % x] % MOD) % MOD;
    vector<long long> grow(n), pull(n), before(n), result(n);
    long long t = 0, done = 0;
    for (int i = 0; i < n; i++) {
        grow[i] = 100 * inv[a[i]] % MOD;
        pull[i] = (100 - a[i]) * inv[a[i]] % MOD;
        before[i] = done;
        t = (grow[i] + pull[i] * t) % MOD;
        done = (done + t) % MOD;  // viz: ahead
    }
    long long fixedPart = 0, slope = 0;
    for (int i = n - 1; i >= 0; i--) {
        result[i] = (before[i] + 1 + fixedPart + slope) % MOD;  // viz: back
        fixedPart = (fixedPart + (1 + slope) * grow[i]) % MOD;
        slope = (1 + slope) * pull[i] % MOD;
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    vector<long long> result = timesWithPractice(n, a);
    for (int i = 0; i < n; i++) cout << result[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
