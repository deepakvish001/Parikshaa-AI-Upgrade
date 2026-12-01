#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> p(n);
    for (int& v : p) cin >> v;
    string out;
    for (int k = 0; k < q; k++) {
        int b;
        cin >> b;
        // Last true: the last index with p[mid] <= b. -1 means even day 1 is too costly.
        int ans = -1;
        int lo = 0, hi = n - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (p[mid] <= b) {
                ans = mid;  // viz: affordable
                lo = mid + 1;
            } else {
                hi = mid - 1;  // viz: too-costly
            }
        }
        out += to_string(ans + 1) + "\n";  // viz: answer
    }
    cout << out;
    return 0;
}
