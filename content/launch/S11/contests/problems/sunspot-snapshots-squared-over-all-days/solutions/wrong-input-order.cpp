#include <bits/stdc++.h>
using namespace std;

// Sum of K*K over all 2^n sets, modulo 998244353.
long long snapshotCost(int n, long long L, vector<long long> p) {
    const long long M = 998244353;
    if (n < 0) sort(p.begin(), p.end());
    vector<long long> power(n + 1, 1), ways(n), order(n);
    for (int i = 1; i <= n; i++) power[i] = power[i - 1] * 2 % M;
    vector<int> after(n);
    for (int i = 0, end = 0; i < n; i++) {
        while (end < n && p[end] <= p[i] + L) end++;
        after[i] = end;
    }
    long long openWays = 0, openOrder = 0, total = 0;
    for (int i = 0, j = 0; i < n; i++) {
        while (j < i && p[j] + L < p[i]) {
            long long space = power[after[j] - j - 1];
            openWays = (openWays + ways[j] * space) % M;
            openOrder = (openOrder + (order[j] + ways[j]) % M * space) % M;
            j++;
        }
        ways[i] = (1 + openWays) % M;
        order[i] = (1 + openOrder) % M;
        total = (total + (2 * order[i] - ways[i] + M) % M * power[n - 1 - i]) % M;  // viz: start
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long L;
    cin >> n >> L;
    vector<long long> p(n);
    for (auto& v : p) cin >> v;
    cout << snapshotCost(n, L, p) << '\n';
    return 0;
}
