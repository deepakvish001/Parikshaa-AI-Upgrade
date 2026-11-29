#include <bits/stdc++.h>
using namespace std;

// Counts the divisors of n by walking i up to sqrt(n): i and n / i come as a pair.
int countDivisors(long long n) {
    int count = 0;
    for (long long i = 1; i * i <= n; i++) {
        if (n % i == 0) {
            count++;                      // i
            if (i != n / i) count++;      // its partner n / i
        }
    }
    return count;
}

int main() {
    cout << countDivisors(36) << '\n';
    cout << countDivisors(28) << '\n';
    cout << countDivisors(1) << '\n';
    cout << countDivisors(1000000000000LL) << '\n';
    return 0;
}
