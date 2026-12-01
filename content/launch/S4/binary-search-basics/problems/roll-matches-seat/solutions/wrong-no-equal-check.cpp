#include <bits/stdc++.h>
using namespace std;

// Mistake: finds the first seat with a[i] >= i, then prints ans without checking that the card
// is exactly ans. When the cards jump over the seat number (a[i] - i goes from -1 straight to 1),
// it prints a seat that does not match.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> a[i];
    int lo = 1, hi = n, ans = -1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] - mid >= 0) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    cout << ans << "\n";
    return 0;
}
