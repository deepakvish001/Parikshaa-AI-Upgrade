#include <bits/stdc++.h>
using namespace std;

// Tries every stretch: for each start l, grows r and keeps the parity mask; at most 1 bit set
// means at most 1 odd letter. Correct, but about n^2 / 2 = 2 * 10^10 steps for n = 2 * 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    long long total = 0;
    for (int l = 0; l < n; l++) {
        int mask = 0;
        for (int r = l; r < n; r++) {
            mask ^= 1 << (s[r] - 'a');
            if ((mask & (mask - 1)) == 0) total++;
        }
    }
    cout << total << '\n';
    return 0;
}
