#include <bits/stdc++.h>
using namespace std;

// price[d] is the cost for a station with d cables, d = 1..n-1. Return the sum of all bills.
long long totalBill(int n, const vector<long long>& price) {
    const long long mod = 1000000007LL;
    vector<long long> inv(n + 1, 1);
    for (int i = 2; i <= n; i++) inv[i] = (mod - mod / i) * inv[mod % i] % mod;
    long long total = 0, ways = 1, power = 1;
    for (int d = n - 1; d >= 1; d--) {
        power = 1;
        for (int k = 0; k < n - 1 - d; k++) power = power * (n - 1) % mod;
        total = (total + price[d] % mod * ways % mod * power) % mod;
        power = power * (n - 1) % mod;
        ways = ways * (d - 1) % mod * inv[n - d] % mod;
    }
    return total * n % mod;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> price(n, 0);
    for (int d = 1; d < n; d++) cin >> price[d];
    cout << totalBill(n, price) << '\n';
    return 0;
}
