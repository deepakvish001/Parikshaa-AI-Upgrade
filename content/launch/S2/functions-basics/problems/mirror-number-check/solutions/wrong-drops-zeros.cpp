#include <bits/stdc++.h>
using namespace std;

long long reverseNumber(long long n) {
    long long rev = 0;
    while (n > 0) {
        rev = rev * 10 + n % 10;
        n /= 10;
    }
    return rev;
}

// Wrong: thinks the zeros at the end "do not count" and removes them first,
// so 10 becomes 1, which reads the same both ways, and it prints YES.
bool isMirror(long long n) {
    while (n > 0 && n % 10 == 0) n /= 10;
    return reverseNumber(n) == n;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        cout << (isMirror(n) ? "YES" : "NO") << '\n';
    }
    return 0;
}
