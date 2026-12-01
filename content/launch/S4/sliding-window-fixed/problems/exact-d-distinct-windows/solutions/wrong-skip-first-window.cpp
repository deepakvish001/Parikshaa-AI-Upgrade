#include <bits/stdc++.h>
using namespace std;

// Bug: off-by-one in the window start. It checks a window only after a song has left (i >= k),
// so the first full window, which ends at i = k - 1, is never checked.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, d;
    cin >> n >> k >> d;
    vector<int> a(n);
    for (auto &x : a) cin >> x;
    map<int, int> cnt;
    long long good = 0;
    for (int i = 0; i < n; i++) {
        cnt[a[i]]++;
        if (i >= k) {
            if (--cnt[a[i - k]] == 0) cnt.erase(a[i - k]);
            if ((int)cnt.size() == d) good++;
        }
    }
    cout << good << '\n';
    return 0;
}
