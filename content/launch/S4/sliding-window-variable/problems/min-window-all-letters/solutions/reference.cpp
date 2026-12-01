#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string t, p;
    cin >> t >> p;
    int n = t.size();
    // need[x] = how many more copies of letter x the window still needs.
    // It goes below 0 when the window holds extra copies of x.
    int need[128] = {0};
    for (char x : p) need[(int)x]++;
    int missing = p.size();   // letters of p, repeats counted, that the window does not cover yet
    int bestLen = n + 1;      // n + 1 means "no window found yet"
    int bestL = 0;
    int l = 0;
    for (int r = 0; r < n; r++) {
        int x = t[r];
        if (need[x] > 0) missing--;
        need[x]--;
        // While t[l..r] covers p, it is a candidate. Shrink it from the left until it breaks.
        while (missing == 0) {
            if (r - l + 1 < bestLen) {
                bestLen = r - l + 1;
                bestL = l;   // viz: better
            }
            int y = t[l];
            need[y]++;
            if (need[y] > 0) {
                missing++;   // viz: broken
            }
            l++;
        }
    }
    if (bestLen > n) cout << "NONE\n";
    else cout << t.substr(bestL, bestLen) << '\n';
    return 0;
}
