#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: from every start l it grows the stretch until the OR reaches k. When no
// stretch (or only a long one) reaches k, that is about n^2 / 2 steps: 2 * 10^10 for 2 * 10^5 days.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, k;
        cin >> n >> k;
        vector<int> a(n);
        for (int i = 0; i < n; i++) cin >> a[i];
        int best = -1;
        for (int l = 0; l < n; l++) {
            int acc = 0;
            for (int r = l; r < n; r++) {
                acc |= a[r];
                if (acc >= k) {
                    if (best == -1 || r - l + 1 < best) best = r - l + 1;
                    break;
                }
            }
        }
        out += to_string(best);
        out += '\n';
    }
    cout << out;
    return 0;
}
