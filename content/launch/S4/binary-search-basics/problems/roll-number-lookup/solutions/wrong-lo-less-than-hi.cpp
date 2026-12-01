#include <bits/stdc++.h>
using namespace std;

// Bug: the loop runs while lo < hi, so it stops when one seat is still left and never looks at it. A roll in that
// last seat is reported as -1.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> r(n);
    for (int& v : r) cin >> v;
    for (int k = 0; k < q; k++) {
        int x;
        cin >> x;
        int lo = 0, hi = n - 1, pos = -1;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (r[mid] == x) {
                pos = mid + 1;
                break;
            }
            if (r[mid] < x) lo = mid + 1;
            else hi = mid - 1;
        }
        cout << pos << '\n';
    }
    return 0;
}
