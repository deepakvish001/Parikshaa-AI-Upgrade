#include <bits/stdc++.h>
using namespace std;

// a[i] is the colour code of bulb i + 1. Return the total glow modulo 1000000007.
long long glowBill(int n, const vector<int>& a) {
    const long long MOD = 1000000007;
    vector<int> prefix(n + 1, 0);
    for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] ^ a[i];  // viz: col
    long long total = 0;
    for (int i = 0; i < 30; i++) {
        for (int j = i; j < 30; j++) {
            long long c[4] = {0, 0, 0, 0};
            for (int p : prefix) c[((p >> i) & 1) | (((p >> j) & 1) << 1)]++;
            long long pairs = (c[0] * c[3] + c[1] * c[2]) % MOD;  // viz: count
            long long weight = (1LL << (i + j)) % MOD;
            long long raw = c[0] * c[3] + c[1] * c[2];
            long long glow = raw * (1LL << (i + j)) * (i == j ? 1 : 2);
            total = (total + (glow % MOD + MOD) % MOD) % MOD;
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    cout << glowBill(n, a) << '\n';
    return 0;
}
