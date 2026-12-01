#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: tries every stretch of days with a running balance. That is
// n(n + 1) / 2 stretches, about 2 * 10^10 for 2 * 10^5 days.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    int best = 0;
    for (int l = 0; l < n; l++) {
        int bal = 0;
        for (int r = l; r < n; r++) {
            bal += (s[r] == 'G') ? 1 : -1;
            if (bal > 0 && r - l + 1 > best) best = r - l + 1;
        }
    }
    cout << best << "\n";
    return 0;
}
