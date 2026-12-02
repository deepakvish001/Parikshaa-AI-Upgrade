#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<long long> a(n);
        long long total = 0;
        for (auto &x : a) {
            cin >> x;
            total += x;
        }
        // Every block except the whole strip lies inside a[0..n-2] or inside a[1..n-1].
        // Sums reach 2 * 10^14: long long.
        long long best = a[0];
        for (int pass = 0; pass < 2; pass++) {
            int lo = (pass == 0) ? 0 : 1, hi = (pass == 0) ? n - 2 : n - 1;
            long long cur = 0;
            for (int i = lo; i <= hi; i++) {
                cur = max(a[i], cur + a[i]);  // the best block that ends at plot i
                best = max(best, cur);  // viz: step
            }
        }
        out += (total > best) ? "YES\n" : "NO\n";
    }
    cout << out;
    return 0;
}
