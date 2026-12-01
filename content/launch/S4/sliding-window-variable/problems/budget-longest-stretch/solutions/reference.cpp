#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long S;
    cin >> n >> S;
    vector<long long> c(n);
    for (auto& x : c) cin >> x;
    // The window is days l..r (0-based). total can reach 2 * 10^14, so long long.
    int best = 0, l = 0;
    long long total = 0;
    for (int r = 0; r < n; r++) {
        total += c[r];  // grow: day r joins on the right
        while (total > S) {  // shrink: while the window is over budget, the leftmost day leaves
            total -= c[l];
            l++;  // viz: shrink
        }
        // Now total <= S (or the window is empty), so l..r is a valid stretch.
        if (r - l + 1 > best) {
            best = r - l + 1;  // viz: better
        }
    }
    cout << best << "\n";
    return 0;
}
