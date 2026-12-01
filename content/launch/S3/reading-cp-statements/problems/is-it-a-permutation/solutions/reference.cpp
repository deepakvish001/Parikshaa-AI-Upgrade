#include <bits/stdc++.h>
using namespace std;

// 1 seen-array for all tests, sized for the largest n (not for the largest value).
// A value above n already means NO, so it is never stored. After each test we clear
// only cells 1..n: the sum of n is at most 2 * 10^5, so all the clearing costs 2 * 10^5.
static bool seen[200001];

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int tc = 0; tc < t; tc++) {
        int n;
        cin >> n;
        vector<int> a(n);
        for (auto& x : a) cin >> x;
        bool ok = true;
        for (int i = 0; i < n; i++) {
            int v = a[i];
            if (v > n || seen[v]) {
                ok = false;
                break;
            }
            seen[v] = true;                                                    // viz: mark
        }
        for (int v = 1; v <= n; v++) seen[v] = false;
        out += ok ? "YES\n" : "NO\n";                                          // viz: verdict
    }
    cout << out;
    return 0;
}
