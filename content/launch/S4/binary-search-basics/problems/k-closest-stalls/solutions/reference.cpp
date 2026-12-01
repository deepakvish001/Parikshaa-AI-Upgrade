#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n);
    for (auto &v : a) cin >> v;
    string out;
    while (q--) {
        long long x;
        int k;
        cin >> x >> k;
        // The answer is a window a[L..L + k - 1]. First true: the first L in [0, n - k] whose window is at
        // least as good as the window 1 step right, x - a[L] <= a[L + k] - x. L = n - k has no window to its
        // right, so it is the default ans and the search tests 0..n - k - 1.
        int lo = 0, hi = n - k - 1, ans = n - k;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (x - a[mid] <= a[mid + k] - x) {   // viz: probe
                ans = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        int L = ans;
        for (int i = L; i < L + k; i++) {
            if (i > L) out += ' ';
            out += to_string(a[i]);
        }
        out += '\n';   // viz: answer
    }
    cout << out;
    return 0;
}
