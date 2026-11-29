#include <bits/stdc++.h>
using namespace std;

// Wrong: the loop runs "while the last digit is not 0" instead of "while n > 0".
// It stops at the first zero from the right, so 370 has 0 digits and 407 has 1.
int countDigits(long long n) {
    int count = 0;
    while (n % 10 != 0) {
        count++;
        n /= 10;
    }
    return count;
}

long long power(long long base, int exp) {
    long long result = 1;
    for (int i = 0; i < exp; i++) result *= base;
    return result;
}

long long digitPowerSum(long long n) {
    int k = countDigits(n);
    long long total = 0;
    while (n > 0) {
        total += power(n % 10, k);
        n /= 10;
    }
    return total;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        cout << (digitPowerSum(n) == n ? "YES" : "NO") << '\n';
    }
    return 0;
}
