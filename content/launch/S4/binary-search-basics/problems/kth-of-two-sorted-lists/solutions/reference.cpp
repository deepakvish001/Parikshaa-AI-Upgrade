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
        // First true: the smallest i in [max(0, k - b), min(a, k)] with B[k - i - 1] <= A[i].
        // i = min(a, k) is always good (A has no next stub, or B gives none), so it is the default ans.
        int lo = max(0, k - b), hi = min(a, k) - 1, ans = min(a, k);
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            int j = k - mid;
            if (B[j - 1] <= A[mid]) {   // viz: probe
                ans = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        int i = ans, j = k - i;
        long long win = 0;
        if (i > 0) win = A[i - 1];
        if (j > 0 && B[j - 1] > win) win = B[j - 1];
        out += to_string(win);   // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
