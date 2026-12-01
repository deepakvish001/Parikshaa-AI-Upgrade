#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: every group is checked with a running count.
// With n = 2 * 10^5 that is about 2 * 10^10 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    int best = 0, start = 0;
    for (int l = 0; l < n; l++) {
        int b = 0;
        for (int r = l; r < n; r++) {
            b += (s[r] == 'B') ? 1 : -1;
            if (b == 0 && r - l + 1 > best) {
                best = r - l + 1;
                start = l + 1;
            }
        }
    }
    cout << best << " " << start << "\n";
    return 0;
}
