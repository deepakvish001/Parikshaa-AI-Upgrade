#include <bits/stdc++.h>
using namespace std;

// Return the bigger of x and y.
int maxOfTwo(int x, int y) {
    // TODO: your code here
    return 0;
}

// Return the smaller of x and y.
int minOfTwo(int x, int y) {
    // TODO: your code here
    return 0;
}

// One test case: one hill station. Read n, then the n readings one by one.
void solve() {
    int n;
    cin >> n;
    int first;
    cin >> first;
    int hi = first;
    int lo = first;
    for (int i = 1; i < n; i++) {
        int x;
        cin >> x;
        hi = maxOfTwo(hi, x);
        lo = minOfTwo(lo, x);
    }
    cout << hi - lo << '\n';
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        solve();
    }
    return 0;
}
