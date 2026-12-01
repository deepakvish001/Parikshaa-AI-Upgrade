#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long x;
    cin >> n >> x;
    vector<long long> a(n);
    for (auto& v : a) cin >> v;
    sort(a.begin(), a.end());  // viz: sorted
    // l is the cheapest snack still in play, r the costliest. Each step settles one of them.
    int l = 0, r = n - 1;
    long long count = 0;  // up to about 2 * 10^10 pairs: 64-bit
    while (l < r) {
        if (a[l] + a[r] <= x) {
            // a[l] fits with a[r], so it fits with every price between l + 1 and r: r - l pairs.
            count += r - l;  // viz: fit
            l++;
        } else {
            // a[r] is too costly even with the cheapest snack left, so it fits with nobody.
            r--;  // viz: drop
        }
    }
    cout << count << "\n";
    return 0;
}
