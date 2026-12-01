#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    string s;
    cin >> n >> k >> s;
    // The window is days l..r (0-based). zeros counts the absent days inside it; each one needs
    // 1 change, so the window is fine while zeros <= k.
    int best = 0, zeros = 0, l = 0;
    for (int r = 0; r < n; r++) {
        if (s[r] == '0') zeros++;  // grow: day r joins on the right
        while (zeros > k) {  // too many absent days: the leftmost day leaves
            if (s[l] == '0') zeros--;
            l++;  // viz: shrink
        }
        if (r - l + 1 > best) {
            best = r - l + 1;  // viz: better
        }
    }
    cout << best << "\n";
    return 0;
}
