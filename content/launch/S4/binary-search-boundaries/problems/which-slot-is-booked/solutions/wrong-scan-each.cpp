#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every query it walks the bookings from the first one until it finds
// the one that holds t or passes t. For a minute late in the season that is all n bookings:
// about 4.1 * 10^9 steps for 5.5 * 10^4 bookings and 7.5 * 10^4 minutes.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> s(n), d(n);
    for (int i = 0; i < n; i++) cin >> s[i] >> d[i];
    string out;
    while (q--) {
        int t;
        cin >> t;
        int ans = 0;
        for (int i = 0; i < n && s[i] <= t; i++) {
            if (t < s[i] + d[i]) {
                ans = i + 1;
                break;
            }
        }
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
