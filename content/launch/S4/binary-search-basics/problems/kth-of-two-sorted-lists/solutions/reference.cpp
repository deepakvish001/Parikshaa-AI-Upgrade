#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<long long> A(n), B(m);
    for (auto &x : A) cin >> x;
    for (auto &x : B) cin >> x;
    string out;
    while (q--) {
        int a, b, k;
        cin >> a >> b >> k;
        // i = how many of the k smallest stubs come from gate A; then j = k - i come from gate B.
        // Find the smallest i in [lo, hi] with B[k - i - 1] <= A[i] (true at i = hi).
        int lo = max(0, k - b), hi = min(a, k);
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            int j = k - mid;
            if (B[j - 1] <= A[mid]) {   // viz: probe
                hi = mid;
            } else {
                lo = mid + 1;
            }
        }
        int i = lo, j = k - i;
        long long ans = 0;
        if (i > 0) ans = A[i - 1];
        if (j > 0 && B[j - 1] > ans) ans = B[j - 1];
        out += to_string(ans);   // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
