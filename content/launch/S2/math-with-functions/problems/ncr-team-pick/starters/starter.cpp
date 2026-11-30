#include <bits/stdc++.h>
using namespace std;

// Return C(n, r): the number of ways to pick r players out of n.
// Tip: do not compute big factorials. Build it step by step: c = c * (n - i) / (i + 1).
long long nCr(int n, int r) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, r;
        cin >> n >> r;
        cout << nCr(n, r) << '\n';
    }
    return 0;
}
