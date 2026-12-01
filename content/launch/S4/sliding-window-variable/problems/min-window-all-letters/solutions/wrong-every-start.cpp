#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every start l it walks right until the window covers p,
// checking all 26 letters after every step. When a needed letter sits only near the end
// (or is missing), every start walks to the end: about n^2 / 2 * 26 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string t, p;
    cin >> t >> p;
    int n = t.size();
    int need[26] = {0};
    for (char x : p) need[x - 'a']++;
    int bestLen = n + 1, bestL = 0;
    for (int l = 0; l < n; l++) {
        int have[26] = {0};
        for (int r = l; r < n; r++) {
            have[t[r] - 'a']++;
            bool ok = true;
            for (int c = 0; c < 26; c++)
                if (have[c] < need[c]) { ok = false; break; }
            if (ok) {
                if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestL = l; }
                break;
            }
        }
    }
    if (bestLen > n) cout << "NONE\n";
    else cout << t.substr(bestL, bestLen) << '\n';
    return 0;
}
