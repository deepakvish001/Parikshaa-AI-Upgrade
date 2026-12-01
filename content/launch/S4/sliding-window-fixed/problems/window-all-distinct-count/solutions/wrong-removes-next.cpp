#include <bits/stdc++.h>
using namespace std;

// Mistake: when the window moves to end at i, it removes a[i - k + 1] instead of a[i - k].
// a[i - k + 1] is the first number of the NEW window, still inside; the number that really
// left, a[i - k], stays in the map.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (auto& x : a) cin >> x;
    map<int, int> cnt;
    int good = 0;
    for (int i = 0; i < n; i++) {
        cnt[a[i]]++;
        if (i >= k) {
            int y = a[i - k + 1];
            if (--cnt[y] == 0) cnt.erase(y);
        }
        if (i >= k - 1 && (int)cnt.size() == k) good++;
    }
    cout << good << "\n";
    return 0;
}
