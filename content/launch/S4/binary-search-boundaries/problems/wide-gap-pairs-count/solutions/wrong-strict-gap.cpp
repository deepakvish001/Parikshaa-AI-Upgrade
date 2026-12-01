#include <bits/stdc++.h>
using namespace std;

// Bug: counts pairs with a[j] - a[i] > d, so it looks for the first a[j] > a[i] + d. A pair whose gap is
// exactly d days is a valid mentor pair, but this skips it.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long d;
    cin >> n >> d;
    vector<long long> a(n);
    for (auto &v : a) cin >> v;
    long long cnt = 0;
    for (int i = 0; i < n; i++) {
        long long need = a[i] + d;
        int lo = i + 1, hi = n - 1, j = n;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] > need) { j = mid; hi = mid - 1; }
            else lo = mid + 1;
        }
        cnt += n - j;
    }
    cout << cnt << "\n";
    return 0;
}
