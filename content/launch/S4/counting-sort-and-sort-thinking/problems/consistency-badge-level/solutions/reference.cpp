#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    // cnt[v] = innings with exactly v runs; every score above n goes to cnt[n].
    vector<int> cnt(n + 1, 0);
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        cnt[min<long long>(x, n)]++;
    }
    int atleast = 0;  // viz: counted
    int ans = 0;
    // Walk h down from n. atleast = how many scores are >= h. The first h that works is the largest.
    for (int h = n; h >= 1; h--) {
        atleast += cnt[h];  // viz: add
        if (atleast >= h) {
            ans = h;  // viz: found
            break;
        }
    }
    cout << ans << "\n";
    return 0;
}
