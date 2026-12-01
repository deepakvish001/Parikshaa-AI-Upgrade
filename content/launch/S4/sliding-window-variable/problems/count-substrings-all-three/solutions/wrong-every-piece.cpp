#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every first bulb it walks right until it has seen all 3 colours.
// When 1 colour appears only near the end of the string, every walk goes almost to the end:
// about n^2 / 2 = 1.25 * 10^11 steps for 5 * 10^5 bulbs.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    long long ans = 0;
    for (int l = 0; l < n; l++) {
        bool r_ = false, g_ = false, b_ = false;
        for (int r = l; r < n; r++) {
            if (s[r] == 'R') r_ = true;
            else if (s[r] == 'G') g_ = true;
            else b_ = true;
            if (r_ && g_ && b_) {
                ans += n - r;
                break;
            }
        }
    }
    cout << ans << '\n';
    return 0;
}
