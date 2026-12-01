#include <bits/stdc++.h>
using namespace std;

// Divisors come in pairs (i, n / i) with i <= sqrt(n), so i only goes up to 10^6.
// i is long long, so i * i is computed in 64 bits and never overflows.
int countDivisors(long long n) {
    int count = 0;                // viz: start
    for (long long i = 1; i * i <= n; i++) {
        if (n % i == 0) {
            if (i * i == n) {
                count += 1;       // viz: square
            } else {
                count += 2;       // viz: pair
            }
        }
    }
    return count;
}

int main() {
    long long n;
    cin >> n;
    int answer = countDivisors(n);   // viz: answer
    cout << answer << "\n";
    return 0;
}
