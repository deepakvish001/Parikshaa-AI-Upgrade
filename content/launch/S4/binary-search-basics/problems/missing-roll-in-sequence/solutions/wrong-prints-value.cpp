#include <bits/stdc++.h>
using namespace std;

// Mistake: finds the first shifted place correctly, then prints the number written there, a[ans].
// That is the number just after the gap, 1 more than the missing one (and 0 when n + 1 is missing).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n + 2, 0);
    for (int i = 1; i <= n; i++) cin >> a[i];
    int lo = 1, hi = n, ans = n + 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] != mid) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    cout << a[ans] << "\n";
    return 0;
}
