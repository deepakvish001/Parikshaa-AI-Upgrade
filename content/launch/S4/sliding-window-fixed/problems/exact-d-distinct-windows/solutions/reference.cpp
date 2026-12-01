#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, d;
    cin >> n >> k >> d;
    vector<int> a(n);
    for (auto &x : a) cin >> x;
    // Compress the ids to 0..m-1 so a plain count array works (faster than a map).
    vector<int> ids(a.begin(), a.end());
    sort(ids.begin(), ids.end());
    ids.erase(unique(ids.begin(), ids.end()), ids.end());
    for (auto &x : a) x = lower_bound(ids.begin(), ids.end(), x) - ids.begin();
    vector<int> cnt(ids.size(), 0);   // how many times each song plays inside the window
    int distinct = 0;                 // songs with cnt > 0
    long long good = 0;
    for (int i = 0; i < n; i++) {
        int x = a[i];                         // song i comes in
        if (cnt[x] == 0) distinct++;
        cnt[x]++;
        if (i >= k) {
            int y = a[i - k];                 // song i - k goes out
            cnt[y]--;
            if (cnt[y] == 0) {
                distinct--;   // viz: erase
            }
        }
        if (i >= k - 1) {
            if (distinct == d) good++;
            int s = i - k + 1;   // viz: window
            (void)s;
        }
    }
    cout << good << '\n';
    return 0;
}
