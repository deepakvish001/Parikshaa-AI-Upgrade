#include <bits/stdc++.h>
using namespace std;

// Wrong: starts the lowest reading at 0 instead of at the first reading.
// When every reading is above 0, lo stays 0 and the swing comes out too big.
void solve() {
    int n;
    cin >> n;
    int hi = -100, lo = 0;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        hi = max(hi, x);
        lo = min(lo, x);
    }
    cout << hi - lo << '\n';
}

int main() {
    int t;
    cin >> t;
    while (t--) solve();
    return 0;
}
