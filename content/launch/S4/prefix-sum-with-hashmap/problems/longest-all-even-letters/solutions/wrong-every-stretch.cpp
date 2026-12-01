#include <bits/stdc++.h>
using namespace std;

// Tries every stretch: for each start l, grows r and keeps the parity mask; mask 0 means all even.
// Correct, but about n^2 / 2 = 2 * 10^10 steps for n = 2 * 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    int best = 0;
    for (int l = 0; l < n; l++) {
        int mask = 0;
        for (int r = l; r < n; r++) {
            mask ^= 1 << (s[r] - 'a');
            if (mask == 0 && r - l + 1 > best) best = r - l + 1;
        }
    }
    cout << best << '\n';
    return 0;
}
