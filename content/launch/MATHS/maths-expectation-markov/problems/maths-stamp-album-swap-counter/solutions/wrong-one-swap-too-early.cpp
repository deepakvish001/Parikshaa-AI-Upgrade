#include <bits/stdc++.h>
using namespace std;

// n designs, d spares buy one swap, h designs and r spares held now. Return the answer mod 998244353.
long long expectedPackets(int n, int d, int h, int r) {
    const long long MOD = 998244353;
    if (h + r / d >= n) return 0;
    long long inv = 1, base = n, e = MOD - 2;
    while (e > 0) {
        if (e & 1) inv = inv * base % MOD;
        base = base * base % MOD;
        e >>= 1;
    }
    vector<long long> nxt;
    for (int i = n - 1; i >= h; i--) {
        int size = max(d * (n - i - 1) + 1, r + 1);
        vector<long long> cur(size + 1, 0);
        long long spare = i * inv % MOD, fresh = (n - i) * inv % MOD;
        for (int j = size - 1; j >= 0; j--) {
            long long after = j < (int)nxt.size() ? nxt[j] : 0;
            cur[j] = (1 + spare * cur[j + 1] + fresh * after) % MOD;
        }
        nxt = cur;  // viz: row
    }
    return nxt[r];
}

int main() {
    int n, d, h, r;
    cin >> n >> d >> h >> r;
    cout << expectedPackets(n, d, h, r) << '\n';
    return 0;
}
