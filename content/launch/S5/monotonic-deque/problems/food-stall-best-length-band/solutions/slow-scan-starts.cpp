#include <bits/stdc++.h>
using namespace std;

// Slow idea: prefix sums, then for every end scan all R - L + 1 allowed starts.
// O(n * (R - L + 1)): about 2.5 * 10^9 steps when n = 100000 and R - L is about 50000.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, L, R;
    cin >> n >> L >> R;
    vector<long long> pre(n + 1, 0);
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        pre[i + 1] = pre[i] + x;
    }
    long long best = LLONG_MIN;
    for (int e = L; e <= n; e++) {
        for (int j = max(0, e - R); j <= e - L; j++) best = max(best, pre[e] - pre[j]);
    }
    cout << best << '\n';
    return 0;
}
