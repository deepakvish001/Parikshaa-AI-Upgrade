#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    // Markers are 1-based: h[1..n], h[0] is unused.
    vector<long long> h(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> h[i];
    // "The road goes down right after marker i" (h[i] > h[i + 1]) is false before the top and
    // true from the top on. Find the first marker where it is true among markers 1..n-1.
    // If none is true, the road rises all the way and the top is marker n, so ans starts at n.
    int lo = 1, hi = n - 1;
    int ans = n;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;  // viz: mid
        // mid <= hi <= n - 1, so h[mid + 1] always exists.
        if (h[mid] > h[mid + 1]) {
            ans = mid;
            hi = mid - 1;  // viz: down
        } else {
            lo = mid + 1;  // viz: up
        }
    }
    cout << ans << "\n";  // viz: top
    return 0;
}
