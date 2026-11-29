#include <bits/stdc++.h>
using namespace std;

// Return how many digits n has. n is at least 1.
int countDigits(long long n) {
    // TODO: your code here
    return 0;
}

// Return base raised to exp, with a loop. power(x, 0) is 1.
long long power(long long base, int exp) {
    // TODO: your code here
    return 1;
}

// Return the sum of every digit of n raised to countDigits(n).
// The sum can pass 2^31, so keep it in a long long.
long long digitPowerSum(long long n) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        cout << (digitPowerSum(n) == n ? "YES" : "NO") << '\n';
    }
    return 0;
}
