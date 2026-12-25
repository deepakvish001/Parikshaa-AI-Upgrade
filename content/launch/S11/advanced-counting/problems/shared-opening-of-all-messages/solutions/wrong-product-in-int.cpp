#include <bits/stdc++.h>
using namespace std;

int totalOpening(const vector<int>& c) {
    const long long mod = 1000000007;
    int n = 0;
    for (int size : c) n += size;
    vector<long long> fact(n + 1, 1), inv(n + 1, 1);
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % mod;
    long long base = fact[n], e = mod - 2, r = 1;
    while (e > 0) {
        if (e & 1) r = r * base % mod;
        base = base * base % mod;
        e >>= 1;
    }
    inv[n] = r;
    for (int i = n; i >= 1; i--) inv[i - 1] = inv[i] * i % mod;
    vector<long long> ways(1, 1);
    for (int size : c) {
        vector<long long> piece(size + 1), merged(ways.size() + size, 0);
        for (int d = 0; d <= size; d++) piece[d] = inv[d] * inv[size - d] % mod * inv[size - d] % mod;
        for (size_t used = 0; used < ways.size(); used++) {
            for (int d = 0; d <= size; d++) {
                merged[used + d] = (merged[used + d] + (int)ways[used] * (int)piece[d]) % mod;  // viz: merge
            }
        }
        ways = merged;
    }
    long long total = 0;
    for (int length = 1; length <= n; length++) {
        long long rest = fact[n - length] * fact[n - length] % mod;
        total = (total + fact[length] * rest % mod * ways[length]) % mod;  // viz: add
    }
    return (int)total;
}

int main() {
    int m;
    cin >> m;
    vector<int> c(m);
    for (int& size : c) cin >> size;
    cout << totalOpening(c) << '\n';
    return 0;
}
