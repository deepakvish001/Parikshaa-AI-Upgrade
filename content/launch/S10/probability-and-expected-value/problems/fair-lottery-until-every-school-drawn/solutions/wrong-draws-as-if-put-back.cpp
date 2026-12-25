#include <bits/stdc++.h>
using namespace std;

// Return the expected number of draws modulo 998244353.
long long expectedDraws(int n, const vector<int>& c) {
    const long long MOD = 998244353;
    int tickets = 0;
    for (int size : c) tickets += size;
    vector<long long> f(tickets + 1, 0), inv(tickets + 2, 1);
    f[0] = 1;
    int top = 0;
    for (int size : c) {
        top += size;
        for (int s = top; s >= size; s--) f[s] = (f[s] - f[s - size] + MOD) % MOD;  // viz: school
    }
    for (int x = 2; x <= tickets + 1; x++) inv[x] = MOD - (MOD / x) * inv[MOD % x] % MOD;
    long long total = 0;
    for (int s = 1; s <= tickets; s++) {
        total = (total - f[s] * inv[s + 1] % MOD + MOD) % MOD;  // viz: sum
    }
    total = 0;
    for (int s = 1; s <= tickets; s++) total = (total - f[s] * inv[s] % MOD + MOD) % MOD;
    return total * tickets % MOD;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> c(n);
    for (int i = 0; i < n; i++) cin >> c[i];
    cout << expectedDraws(n, c) << '\n';
    return 0;
}
