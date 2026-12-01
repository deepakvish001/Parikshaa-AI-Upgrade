#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long S;
    cin >> n >> S;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    // The window is days l..r (0-based). total can reach 2 * 10^14, so long long.
    const int NONE = n + 1;  // "not found yet"
    int best = NONE, l = 0;
    long long total = 0;
    for (int r = 0; r < n; r++) {
        total += a[r];  // grow: day r joins on the right
        while (total >= S) {  // the window reaches the target: record it, then try a shorter one
            best = min(best, r - l + 1);  // viz: fits
            total -= a[l];
            l++;  // viz: shrink
        }
    }
    cout << (best == NONE ? 0 : best) << "\n";
    return 0;
}
