#include <bits/stdc++.h>
using namespace std;

// Mistake: records the window at the moment it becomes valid, and only then shrinks it.
// The extra letters at the front are still inside when it is recorded, so the length is too big.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string t, p;
    cin >> t >> p;
    int n = t.size();
    int need[128] = {0};
    for (char x : p) need[(int)x]++;
    int missing = p.size(), bestLen = n + 1, bestL = 0, l = 0;
    for (int r = 0; r < n; r++) {
        int x = t[r];
        if (need[x] > 0) missing--;
        need[x]--;
        if (missing == 0 && r - l + 1 < bestLen) {
            bestLen = r - l + 1;
            bestL = l;
        }
        while (missing == 0) {
            int y = t[l];
            need[y]++;
            if (need[y] > 0) missing++;
            l++;
        }
    }
    if (bestLen > n) cout << "NONE\n";
    else cout << t.substr(bestL, bestLen) << '\n';
    return 0;
}
