#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (auto &x : a) cin >> x;
    // Compress the colours to 0..m-1 so plain arrays work.
    vector<int> ids(a.begin(), a.end());
    sort(ids.begin(), ids.end());
    ids.erase(unique(ids.begin(), ids.end()), ids.end());
    for (auto &x : a) x = lower_bound(ids.begin(), ids.end(), x) - ids.begin();
    vector<int> f(ids.size(), 0);   // f[colour] = tiles of that colour inside the window
    vector<int> cnt(k + 2, 0);      // cnt[c] = how many colours have exactly c tiles inside
    int maxf = 0;                   // the largest f[colour] inside the window
    int best = k;
    for (int i = 0; i < n; i++) {
        int x = a[i];                         // tile i comes in
        int c = f[x];
        if (c > 0) cnt[c]--;   // cnt[0] is not used
        f[x] = c + 1;
        cnt[c + 1]++;
        maxf = max(maxf, c + 1);
        if (i >= k) {
            int y = a[i - k];                 // tile i - k goes out
            c = f[y];
            cnt[c]--;
            if (c == maxf && cnt[c] == 0) {
                maxf--;   // viz: drop
            }
            f[y] = c - 1;
            if (c > 1) cnt[c - 1]++;
        }
        if (i >= k - 1) {
            best = min(best, k - maxf);   // viz: window
        }
    }
    cout << best << '\n';
    return 0;
}
