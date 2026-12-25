#include <bits/stdc++.h>
using namespace std;

// Count the ordered ways to write N as a product of exactly k numbers, each at least 2, modulo 1000000007.
long long coursePlans(long long N, int k) {
    const long long mod = 1000000007;
    static long long choose[90][90];
    for (int a = 0; a < 90; a++) {
        choose[a][0] = 1;
        for (int b = 1; b <= a; b++) choose[a][b] = (choose[a - 1][b - 1] + choose[a - 1][b]) % mod;
    }
    vector<int> powers;
    long long rest = N;
    for (long long p = 2; p * p <= rest; p++) {
        if (rest % p != 0) continue;
        int e = 0;
        while (rest % p == 0) rest /= p, e++;
        powers.push_back(e);
    }
    if (rest > 1) powers.push_back(1);
    long long total = 0;
    for (int j = 1; j <= k; j++) {
        long long withIdle = 1;
        for (int e : powers) withIdle = withIdle * choose[e + j - 1][e] % mod;  // viz: share
        long long term = choose[k][j] * withIdle % mod;
        total = (total + ((k - j) % 2 == 0 ? term : mod - term)) % mod;  // viz: term
    }
    return total;
}

int main() {
    int q;
    cin >> q;
    while (q--) {
        long long N;
        int k;
        cin >> N >> k;
        cout << coursePlans(N, k) << '\n';
    }
    return 0;
}
