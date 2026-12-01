#include <bits/stdc++.h>
using namespace std;

// Fix a cheapest item m. Its partner is the cheapest item from any other stall.
// Prices go up to 2*10^9, so the sum needs long long.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int tc = 0; tc < t; tc++) {
        int n;
        cin >> n;
        vector<long long> a(n);
        vector<int> c(n);
        for (auto &x : a) cin >> x;
        for (auto &x : c) cin >> x;
        int m = 0;
        for (int i = 1; i < n; i++) {
            if (a[i] < a[m]) {
                m = i;                                                         // viz: new-min
            }
        }
        long long best = -1;
        for (int i = 0; i < n; i++) {
            if (c[i] != c[m] && (best == -1 || a[i] < best)) {
                best = a[i];                                                   // viz: partner
            }
        }
        if (best == -1) {
            out += "-1\n";                                                     // viz: none
        } else {
            out += to_string(a[m] + best) + "\n";                              // viz: answer
        }
    }
    cout << out;
    return 0;
}
