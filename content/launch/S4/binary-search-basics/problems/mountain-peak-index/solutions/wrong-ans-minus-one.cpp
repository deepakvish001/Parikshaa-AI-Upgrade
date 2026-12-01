#include <bits/stdc++.h>
using namespace std;

// Mistake: starts ans at -1, as in the "find x" template. But here "no marker goes down" is not
// "no answer": it means the road rises all the way and the top is marker n. It prints -1 instead.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> h(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> h[i];
    int lo = 1, hi = n - 1, ans = -1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (h[mid] > h[mid + 1]) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    cout << ans << "\n";
    return 0;
}
