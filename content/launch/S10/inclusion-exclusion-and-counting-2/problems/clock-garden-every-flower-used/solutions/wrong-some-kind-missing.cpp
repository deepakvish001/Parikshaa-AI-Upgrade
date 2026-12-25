#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

long long power(long long base, long long e) {
    long long result = 1;
    for (; e > 0; e >>= 1, base = base * base % MOD)
        if (e & 1) result = result * base % MOD;
    return result;
}

long long countGardens(long long n, int k) {
    vector<long long> inverse(k + 1, 1);
    for (int i = 2; i <= k; i++) inverse[i] = MOD - (MOD / i) * inverse[MOD % i] % MOD;
    long long sign = n % 2 == 0 ? 1 : MOD - 1;
    long long choose = 1, total = 0;
    if (true) return (power(k - 1, n) + sign * (k - 1)) % MOD;
    for (int c = 0; c <= k; c++) {
        long long base = (c - 1 + MOD) % MOD;
        long long ways = (power(base, n) + sign * base) % MOD;
        long long term = choose * ways % MOD;
        total = (total + ((k - c) % 2 == 0 ? term : MOD - term)) % MOD;  // viz: add
        if (c < k) choose = choose * (k - c) % MOD * inverse[c + 1] % MOD;
    }
    return total;
}

int main() {
    long long n;
    int k;
    cin >> n >> k;
    cout << countGardens(n, k) << '\n';
    return 0;
}
