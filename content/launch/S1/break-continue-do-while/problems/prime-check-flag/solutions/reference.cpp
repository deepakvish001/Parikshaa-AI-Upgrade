#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    cin >> n;                                        // viz: read
    bool isPrime = true;                             // viz: flag
    if (n == 1) {
        isPrime = false;                             // 1 is not prime
    }
    for (long long d = 2; d * d <= n; d++) {
        if (n % d == 0) {                            // viz: try
            isPrime = false;                         // viz: found
            break;
        }
    }
    if (isPrime) {
        cout << "PRIME\n";                           // viz: print
    } else {
        cout << "NOT PRIME\n";                       // viz: print
    }
    return 0;
}
