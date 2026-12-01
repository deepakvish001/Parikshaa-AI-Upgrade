#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (auto& x : a) cin >> x;
    // licence number -> how many times it is in the window; only counts >= 1 are kept
    unordered_map<int, int> cnt;
    cnt.reserve(2 * k + 16);
    int good = 0;
    for (int i = 0; i < n; i++) {
        cnt[a[i]]++;
        if (i >= k) {
            // The window is now i - k + 1 .. i, so a[i - k] goes out.
            int y = a[i - k];
            if (--cnt[y] == 0) {
                cnt.erase(y);  // viz: erase
            }
        }
        if (i >= k - 1) {
            bool ok = (int)cnt.size() == k;  // viz: check
            if (ok) {
                good++;  // viz: good
            }
        }
    }
    cout << good << "\n";
    return 0;
}
