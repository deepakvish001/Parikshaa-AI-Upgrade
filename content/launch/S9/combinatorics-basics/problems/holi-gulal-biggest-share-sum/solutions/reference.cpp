#include <bits/stdc++.h>
using namespace std;

long long biggestSum(int n, int k) {
    const long long M = 1000000007;
    int size = n + k + 1;
    vector<long long> fact(size, 1), inv(size, 1);
    for (int i = 1; i < size; i++) fact[i] = fact[i - 1] * i % M;
    long long b = fact[size - 1], e = M - 2, r = 1;
    for (; e > 0; e >>= 1, b = b * b % M)
        if (e & 1) r = r * b % M;
    inv[size - 1] = r;
    for (int i = size - 1; i > 0; i--) inv[i - 1] = inv[i] * i % M;
    long long total = 0;
    for (int v = 1; v <= n; v++) {
        for (int j = 1; j <= min(k, n / v); j++) {
            int left = n - j * v;
            long long pick = fact[k] * inv[j] % M * inv[k - j] % M;
            long long ways = fact[left + k - 1] * inv[left] % M * inv[k - 1] % M;
            long long term = pick * ways % M;
            total = (total + (j % 2 ? term : M - term)) % M;  // viz: term
        }
    }
    return total;
}

int main() {
    int n, k;
    cin >> n >> k;
    cout << biggestSum(n, k) << '\n';
    return 0;
}
