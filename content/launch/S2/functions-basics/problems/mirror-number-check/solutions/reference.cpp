#include <bits/stdc++.h>
using namespace std;

// Take digits off the end of n one by one and put them on the end of rev.
// rev can reach about 10^10, so it must be long long.
long long reverseNumber(long long n) {
    long long rev = 0;
    while (n > 0) {
        long long digit = n % 10;
        rev = rev * 10 + digit;  // viz: build
        n /= 10;
    }
    return rev;
}

// A mirror number reads the same both ways: its reverse is itself.
bool isMirror(long long n) {
    return reverseNumber(n) == n;
}

// One test case: read one pass number, print YES or NO.
void solve() {
    long long n;
    cin >> n;
    string answer = isMirror(n) ? "YES" : "NO";
    cout << answer << '\n';  // viz: print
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
