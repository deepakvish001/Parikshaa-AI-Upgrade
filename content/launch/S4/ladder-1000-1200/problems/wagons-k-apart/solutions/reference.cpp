#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, k;
        cin >> n >> k;
        vector<long long> a(n);
        for (auto &x : a) cin >> x;
        // Positions with the same remainder mod k form 1 group: sort every group in place.
        vector<long long> group;
        for (int r = 0; r < k; r++) {
            group.clear();
            for (int i = r; i < n; i += k) group.push_back(a[i]);
            sort(group.begin(), group.end());
            for (int i = r, j = 0; i < n; i += k, j++) a[i] = group[j];  // viz: group
        }
        // Now the whole line must be in order; equal loads next to each other are fine.
        bool ok = true;
        for (int i = 0; i + 1 < n; i++) {
            if (a[i] > a[i + 1]) {
                ok = false;  // viz: bad
                break;
            }
        }
        out += ok ? "YES\n" : "NO\n";  // viz: verdict
    }
    cout << out;
    return 0;
}
