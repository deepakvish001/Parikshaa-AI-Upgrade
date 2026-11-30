#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;                    // up to 10^18: needs 64 bits
    cin >> n;                       // viz: read
    // find the biggest power of 2 that is not more than n (for n = 0 it stays 1)
    long long p = 1;
    while (p <= n / 2) {            // same as p * 2 <= n, but p * 2 can never overflow
        p = p * 2;                  // viz: power
    }
    // print the binary digits from the biggest place down to the place 1
    while (p > 0) {
        long long d = n / p;        // viz: digit
        cout << d;
        n = n % p;                  // viz: rest
        p = p / 2;
    }
    cout << "\n";                   // viz: done
    return 0;
}
