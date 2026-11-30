#include <bits/stdc++.h>
using namespace std;

// Wrong: thinks the smallest power of two is 2, so the base case is n == 2.
// For n = 1 the odd check fires first and says NO, but 1 = 2^0 is a power of two.
bool isPowerOfTwo(long long n) {
    if (n == 2) return true;
    if (n % 2 == 1) return false;
    return isPowerOfTwo(n / 2);
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        cout << (isPowerOfTwo(n) ? "YES" : "NO") << '\n';
    }
    return 0;
}
