#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: from every start it extends to the right with a fresh count
// table. When k is large (or the string is one colour) no start ever stops early, so it does
// about n^2 / 2 = 2 * 10^10 steps for n = 2 * 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    string s;
    cin >> n >> k >> s;
    int best = 0;
    for (int l = 0; l < n; l++) {
        int cnt[26] = {0};
        int top = 0;
        for (int r = l; r < n; r++) {
            int c = s[r] - 'A';
            if (++cnt[c] > top) top = cnt[c];
            if ((r - l + 1) - top > k) break;
            best = max(best, r - l + 1);
        }
    }
    cout << best << "\n";
    return 0;
}
