#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;                        // the swapped number can pass 2^31 - 1: use 64 bits
    cin >> n;                           // viz: read
    int k = 0;                          // pass 1: count the digits, on a copy
    long long t = n;
    while (t > 0) {
        k++;
        t = t / 10;                     // viz: count
    }
    long long p = 1;                    // p = 10^(k-1), the place of the first digit
    for (int i = 1; i < k; i++) {
        p = p * 10;                     // viz: place
    }
    long long ans;
    if (k == 1) {
        ans = n;                        // 1 digit: first and last are the same digit
    } else {
        long long first = n / p;
        long long last = n % 10;
        long long middle = (n % p) / 10;            // viz: parts
        ans = last * p + middle * 10 + first;       // viz: swap
    }
    cout << ans << "\n";                // viz: print
    return 0;
}
