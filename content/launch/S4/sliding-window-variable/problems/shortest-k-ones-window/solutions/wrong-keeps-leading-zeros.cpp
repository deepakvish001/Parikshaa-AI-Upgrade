#include <bits/stdc++.h>
using namespace std;

// Mistake: shrinks the window only while it has more than k lit lamps, and never cuts the
// unlit lamps at its front. A window with exactly k lit lamps then often starts with 0s,
// so the "shortest" stretch it finds is too long.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    string s;
    cin >> n >> k >> s;
    int ones = 0, l = 0, bestLen = n + 1, bestL = 0;
    for (int r = 0; r < n; r++) {
        if (s[r] == '1') ones++;
        while (ones > k) {
            if (s[l] == '1') ones--;
            l++;
        }
        if (ones == k && s[r] == '1') {
            int length = r - l + 1;
            if (length < bestLen || (length == bestLen && s.compare(l, length, s, bestL, length) < 0)) {
                bestLen = length;
                bestL = l;
            }
        }
    }
    if (bestLen > n) cout << "NONE\n";
    else cout << s.substr(bestL, bestLen) << '\n';
    return 0;
}
