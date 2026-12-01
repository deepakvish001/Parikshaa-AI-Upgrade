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
        // The answer is a window a[L..L + k - 1]. Find the first L in [0, n - k] whose window is at least
        // as good as the window 1 step right: x - a[L] <= a[L + k] - x (true at L = n - k).
        int lo = 0, hi = n - k;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (x - a[mid] <= a[mid + k] - x) {   // viz: probe
                hi = mid;
            } else {
                lo = mid + 1;
            }
        }
        int L = lo;
        for (int i = L; i < L + k; i++) {
            if (i > L) out += ' ';
            out += to_string(a[i]);
        }
        out += '\n';   // viz: answer
    }
    cout << out;
    return 0;
}
