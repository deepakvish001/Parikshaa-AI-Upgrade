#include <bits/stdc++.h>
using namespace std;

// Wrong: starts the sum at 1 for every n, without the n == 1 special case.
// 1 has no proper divisor, but this returns 1, so 1 looks PERFECT.
long long properDivisorSum(long long n) {
    long long total = 1;
    for (long long i = 2; i * i <= n; i++) {
        if (n % i == 0) {
            total += i;
            if (i != n / i) total += n / i;
        }
    }
    return total;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        long long s = properDivisorSum(n);
        cout << (s == n ? "PERFECT" : s > n ? "ABUNDANT" : "DEFICIENT") << '\n';
    }
    return 0;
}
