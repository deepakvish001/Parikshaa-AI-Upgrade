#include <bits/stdc++.h>
using namespace std;

// Bug: forgets to sort the halls by capacity. It builds the suffix minimum and runs the binary
// search on the halls in input order, where "capacity >= g" does not flip only once, so the
// search lands on a random hall and the suffix holds the wrong halls.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> cap(n), rent(n), suf(n);
    for (int i = 0; i < n; i++) cin >> cap[i] >> rent[i];
    for (int i = n - 1; i >= 0; i--) suf[i] = (i == n - 1) ? rent[i] : std::min(rent[i], suf[i + 1]);
    string out;
    while (q--) {
        int g;
        cin >> g;
        int lo = 0, hi = n - 1, idx = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (cap[mid] >= g) {
                idx = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        out += to_string(idx >= 0 ? suf[idx] : -1);
        out += '\n';
    }
    cout << out;
    return 0;
}
