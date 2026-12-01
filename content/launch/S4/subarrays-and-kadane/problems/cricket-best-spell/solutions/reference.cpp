#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> v(n + 1);
    for (int i = 1; i <= n; i++) cin >> v[i];
    // cur = best total of a block ending on the current over, s = its first over.
    // Totals reach 2 * 10^14, so long long. The best starts at over 1 alone, not at 0.
    long long cur = v[1];
    int s = 1;
    long long best = v[1];
    int bl = 1, br = 1;  // viz: first
    for (int i = 2; i <= n; i++) {
        if (cur < 0) {
            // The block so far only drags us down: start fresh at over i, and move s too.
            cur = v[i]; s = i;  // viz: fresh
        } else {
            // cur >= 0: carrying on never hurts, and on a 0 it keeps the earlier start.
            cur += v[i];  // viz: extend
        }
        if (cur > best) {  // strictly larger: on a tie the earlier block stays
            best = cur; bl = s; br = i;  // viz: better
        }
    }
    cout << best << " " << bl << " " << br << "\n";
    return 0;
}
