#include <bits/stdc++.h>
using namespace std;

const long long M = 1000000007LL;

long long power(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % M)
        if (e & 1) r = r * b % M;
    return r;
}

long long countSheds(int n, int k, int d) {
    if (k > n) return 0;
    if (n < d) return k == n ? 1 : 0;
    int size = n - d + 1, groups = k - d + 1;
    if (groups <= 0) return 0;
    vector<long long> fact(groups + 1, 1), inv(groups + 1, 1);
    for (int i = 1; i <= groups; i++) fact[i] = fact[i - 1] * i % M;
    inv[groups] = power(fact[groups], M - 2);
    for (int i = groups; i > 0; i--) inv[i - 1] = inv[i] * i % M;
    long long total = 0;
    for (int i = 0; i <= groups; i++) {
        long long term = inv[i] * inv[groups - i] % M * power(groups - i, size) % M;  // viz: term
        total = (i % 2 ? total - term + M : total + term) % M;  // viz: add
    }
    return total;
}

int main() {
    int n, k, d;
    cin >> n >> k >> d;
    cout << countSheds(n, k, d) << '\n';
    return 0;
}
