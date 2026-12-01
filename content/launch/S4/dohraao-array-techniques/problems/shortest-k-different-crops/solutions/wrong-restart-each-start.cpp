#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every start l it walks right again until it has seen k crops.
// When the window must reach a crop near the end of the row, every start walks to the end:
// about n^2 / 2 = 5 * 10^9 steps for n = 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    vector<int> seenAt(100001, -1);   // seenAt[c] == l means crop c was seen in the walk from l
    int best = -1;
    for (int l = 0; l < n; l++) {
        int kinds = 0;
        for (int r = l; r < n; r++) {
            if (seenAt[a[r]] != l) {
                seenAt[a[r]] = l;
                kinds++;
            }
            if (kinds >= k) {
                if (best == -1 || r - l + 1 < best) best = r - l + 1;
                break;
            }
        }
    }
    cout << best << '\n';
    return 0;
}
