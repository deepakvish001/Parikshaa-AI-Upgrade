#include <bits/stdc++.h>
using namespace std;

// Return n with its digits in the opposite order, for example 1230 -> 321.
// The reverse can be bigger than an int can hold, so use long long.
long long reverseNumber(long long n) {
    // TODO: your code here
    return 0;
}

// Return true if n reads the same both ways. Tip: use reverseNumber.
bool isMirror(long long n) {
    // TODO: your code here
    return false;
}

// One test case: read one pass number, print YES or NO.
void solve() {
    long long n;
    cin >> n;
    cout << (isMirror(n) ? "YES" : "NO") << '\n';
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
