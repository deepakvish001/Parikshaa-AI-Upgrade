#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // cnt[c] = how many fields of the window a[l..r] grow crop c (crop codes are 1..10^5).
    vector<int> cnt(100001, 0);
    int kinds = 0;      // how many crops have cnt >= 1, the different crops of the window
    int best = n + 1;   // n + 1 means "no window found yet"
    int l = 0;
    for (int r = 0; r < n; r++) {
        int x = a[r];
        cnt[x]++;
        if (cnt[x] == 1) {
            kinds++;   // viz: new
        }
        // While a[l..r] has at least k crops, it is a valid window: record it, then drop field l.
        while (kinds >= k) {
            best = min(best, r - l + 1);   // viz: record
            int y = a[l];
            cnt[y]--;
            if (cnt[y] == 0) kinds--;
            l++;
        }
    }
    cout << (best <= n ? best : -1) << '\n';
    return 0;
}
