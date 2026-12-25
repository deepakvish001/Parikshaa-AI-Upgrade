#include <bits/stdc++.h>
using namespace std;

long long totalViewers(vector<int> h, int k) {
    const long long MOD = 1000000007LL;
    int n = h.size();
    long long orders = 1;
    for (int i = 2; i <= n; i++) orders = orders * i % MOD;
    vector<long long> inv(n + 1, 1);
    for (int i = 2; i <= n; i++) inv[i] = (MOD - MOD / i) * inv[MOD % i] % MOD;
    sort(h.rbegin(), h.rend());
    long long total = 0;
    int g = 0;
    for (int x : h) {
        while (h[g] > x) g++;
        int same = g;
        g = same + 1;
        total = (total + (long long)min(k, g) * inv[g]) % MOD;  // viz: child
    }
    return total * orders % MOD;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> h(n);
    for (int& x : h) cin >> x;
    cout << totalViewers(h, k) << '\n';
    return 0;
}
