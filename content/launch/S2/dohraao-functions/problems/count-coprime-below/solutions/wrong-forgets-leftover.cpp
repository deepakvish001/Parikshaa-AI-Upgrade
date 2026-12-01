#include <bits/stdc++.h>
using namespace std;

// Wrong: after the loop it forgets the prime that is left in m. For 14 the loop
// removes 2, leaves m = 7, and 7 is never used, so it prints 7 instead of 6.
long long countCoprime(long long n) {
    long long result = n;
    long long m = n;
    for (long long p = 2; p * p <= m; p++) {
        if (m % p == 0) {
            while (m % p == 0) m /= p;
            result = result / p * (p - 1);
        }
    }
    return result;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        cout << countCoprime(n) << '\n';
    }
    return 0;
}
