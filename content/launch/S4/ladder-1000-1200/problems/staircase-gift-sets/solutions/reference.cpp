#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long b;
    cin >> n >> b;
    vector<long long> p(n);
    for (auto& x : p) cin >> x;
    // The set is boxes l..r (0-based). total is their price, up to 2 * 10^14, so long long.
    int l = 0, best = 0;
    long long total = 0;
    for (int r = 0; r < n; r++) {
        if (r > 0 && p[r] < p[r - 1]) {
            // the price drops: no set can hold both r - 1 and r, so start again at r
            l = r;
            total = 0;  // viz: drop
        }
        total += p[r];  // viz: add
        while (total > b) {
            total -= p[l];
            l++;  // viz: shrink
        }
        if (r - l + 1 > best) {
            best = r - l + 1;  // viz: best
        }
    }
    cout << best << "\n";
    return 0;
}
