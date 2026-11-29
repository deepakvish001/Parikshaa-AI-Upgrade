#include <bits/stdc++.h>
using namespace std;

// Return the distance between markers x and y. It is never negative.
// Write the if yourself: do not use abs(). The answer can be 4 * 10^9, so it is long long.
long long absDiff(long long x, long long y) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long x, y;
        cin >> x >> y;
        cout << absDiff(x, y) << '\n';
    }
    return 0;
}
