#include <bits/stdc++.h>
using namespace std;

// Return true if n is a power of two (1, 2, 4, 8, ...), using recursion (no loop).
// Base cases: n == 1 and odd n. Recursive case: check n / 2.
bool isPowerOfTwo(long long n) {
    // TODO: your code here
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long n;
        cin >> n;
        out += isPowerOfTwo(n) ? "YES" : "NO";
        out += '\n';
    }
    cout << out;
    return 0;
}
