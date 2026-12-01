#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    cin >> n;                                        // viz: read
    long long m = n + 1;
    while (true) {
        bool isPrime = true;
        for (long long d = 2; d * d <= m; d++) {
            if (m % d == 0) {
                isPrime = false;                     // viz: divisor
                break;
            }
        }
        if (isPrime) {
            break;                                   // viz: found
        }
        m++;                                         // viz: next
    }
    cout << m << "\n";                               // viz: print
    return 0;
}
