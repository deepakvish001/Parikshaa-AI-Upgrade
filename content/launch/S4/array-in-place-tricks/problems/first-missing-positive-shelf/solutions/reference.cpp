#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // Phase 1: send every label v in 1..n to its home index v - 1 by swaps.
    // A label that is out of range, or whose home already holds v, stays where it is.
    for (int i = 0; i < n; i++) {
        while (a[i] >= 1 && a[i] <= n && a[a[i] - 1] != a[i]) {
            int v = a[i];
            int j = v - 1;               // compute the target index first
            a[i] = a[j]; a[j] = v;       // viz: swap
        }
    }
    // Phase 2: the first index whose label is not its home number gives the answer.
    int ans = n + 1;
    for (int i = 0; i < n; i++) {
        if (a[i] != i + 1) {
            ans = i + 1;   // viz: found
            break;
        }
    }
    cout << ans << '\n';
    return 0;
}
