#include <bits/stdc++.h>
using namespace std;

// The bigger of two numbers. On a tie both are the same, so either is right.
int maxOfTwo(int x, int y) {
    if (x > y) return x;
    return y;
}

// The smaller of two numbers.
int minOfTwo(int x, int y) {
    if (x < y) return x;
    return y;
}

// One test case: one hill station. Read n, then the n readings one by one.
void solve() {
    int n;
    cin >> n;
    int first;
    cin >> first;
    int hi = first;
    int lo = first;  // viz: start
    for (int i = 1; i < n; i++) {
        int x;
        cin >> x;
        hi = maxOfTwo(hi, x);
        lo = minOfTwo(lo, x);  // viz: update
    }
    int swing = hi - lo;
    cout << swing << '\n';  // viz: print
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
