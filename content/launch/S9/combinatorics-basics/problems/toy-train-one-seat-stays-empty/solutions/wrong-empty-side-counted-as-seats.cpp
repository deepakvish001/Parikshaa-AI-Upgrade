#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

long long power(long long base, long long e) {
    long long result = 1;
    base %= MOD;
    while (e > 0) {
        if (e & 1) result = result * base % MOD;
        base = base * base % MOD;
        e >>= 1;
    }
    return result;
}

long long part(long long seats, long long kids) {
    if (kids == 0) return (seats + 1) % MOD;
    return (seats + 1 - kids) * power(seats + 1, kids - 1) % MOD;
}

// Return the number of favourite lists (mod MOD) that seat everyone and leave seat x empty.
long long countLists(long long s, long long c, long long x) {
    long long front = x - 1, back = s - x;
    long long low = c - back > 0 ? c - back : 0;
    long long high = c < front ? c : front;
    if (low > high) return 0;
    vector<long long> inv(high + 2, 1);
    for (long long i = 2; i <= high; i++) inv[i] = MOD - (MOD / i) * inv[MOD % i] % MOD;
    long long ways = 1, total = 0;
    for (long long j = 0; j <= high; j++) {
        if (j) ways = ways * (c - j + 1) % MOD * inv[j] % MOD;
        if (j >= low) {
            total = (total + ways * part(front, j) % MOD * part(back, c - j)) % MOD;  // viz: split
        }
    }
    return total;
}

int main() {
    long long s, c, x;
    cin >> s >> c >> x;
    cout << countLists(s, c, x) << '\n';
    return 0;
}
