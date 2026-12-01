#include <bits/stdc++.h>
using namespace std;

// Slow idea: the right DP, but every best[i] scans the k earlier nights. O(n * k):
// about 5 * 10^9 steps when n = 100000 and k = 50000.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> cost(n + 2, 0), best(n + 2, 0);
    for (int i = 1; i <= n; i++) cin >> cost[i];
    for (int i = 1; i <= n + 1; i++) {
        long long low = LLONG_MAX;
        for (int j = max(0, i - k); j < i; j++) low = min(low, best[j]);
        best[i] = cost[i] + low;
    }
    cout << best[n + 1] << '\n';
    return 0;
}
