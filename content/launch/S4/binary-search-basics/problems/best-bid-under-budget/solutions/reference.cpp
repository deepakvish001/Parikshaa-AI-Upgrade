#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    string out;
    for (int k = 0; k < q; k++) {
        int x;
        cin >> x;
        // Invariant: every price left of lo is <= x, every price right of hi is > x.
        int lo = 0, hi = n - 1;
        int best = -1;  // the costliest affordable price seen so far
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;  // viz: look
            if (a[mid] <= x) {
                best = a[mid];  // affordable: keep it, then try to the right
                lo = mid + 1;
            } else {
                hi = mid - 1;  // too costly: everything from mid to the right is too costly
            }
        }
        out += to_string(best);  // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
