#include <bits/stdc++.h>
using namespace std;

// Wrong: shrinks only while the window has MORE than k crops and records it when it has exactly k.
// Repeated crops at the left end are never dropped, so the recorded windows are too long.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    vector<int> cnt(100001, 0);
    int kinds = 0, best = n + 1, l = 0;
    for (int r = 0; r < n; r++) {
        if (++cnt[a[r]] == 1) kinds++;
        while (kinds > k) {
            if (--cnt[a[l]] == 0) kinds--;
            l++;
        }
        if (kinds == k) best = min(best, r - l + 1);
    }
    cout << (best <= n ? best : -1) << '\n';
    return 0;
}
