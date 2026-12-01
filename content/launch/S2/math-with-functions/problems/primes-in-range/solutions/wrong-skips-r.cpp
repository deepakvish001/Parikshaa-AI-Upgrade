#include <bits/stdc++.h>
using namespace std;

bool isPrime(long long n) {
    if (n < 2) return false;
    for (long long i = 2; i * i <= n; i++) {
        if (n % i == 0) return false;
    }
    return true;
}

// Wrong: the loop uses k < r, so r itself is never checked. When r is prime,
// the count is one too small.
int main() {
    long long l, r;
    cin >> l >> r;
    long long count = 0;
    for (long long k = l; k < r; k++) {
        if (isPrime(k)) count++;
    }
    cout << count << '\n';
    return 0;
}
