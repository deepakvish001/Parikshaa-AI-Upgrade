#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;

int countLineups(int n, const vector<int>& sizes) {
    vector<long long> allowed(n + 1, 0), weight(n + 1, 0), fact(n + 1, 1), inverse(n + 1, 1), share(n + 1, 0), ways(n + 1, 0);
    for (int s : sizes) allowed[s] = 1;
    for (int size = 1; size <= n; size++) {
        long long value = allowed[size];
        for (int j = 1; j < size; j++)
            if (allowed[j]) value = (value + MOD - weight[size - j]) % MOD;
        weight[size] = value;
    }
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
    long long base = fact[n], power = MOD - 2, result = 1;
    while (power > 0) {
        if (power & 1) result = result * base % MOD;
        base = base * base % MOD;
        power >>= 1;
    }
    inverse[n] = result;
    for (int i = n; i > 0; i--) inverse[i - 1] = inverse[i] * i % MOD;
    for (int s = 1; s <= n; s++) share[s] = weight[s] * inverse[s] % MOD;
    ways[0] = 1;
    for (int length = 1; length <= n; length++) {
        long long value = 0;
        for (int s = 1; s <= length; s++) value = (value + (int)((unsigned)share[s] * (unsigned)ways[length - s])) % MOD;
        ways[length] = value;  // viz: line
    }
    return ways[n] * fact[n] % MOD;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> sizes(m);
    for (int& x : sizes) cin >> x;
    cout << countLineups(n, sizes) << '\n';
    return 0;
}
