#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;                    // up to 10^18: needs 64 bits
    cin >> n;                       // viz: read
    int even = 0, odd = 0;
    if (n == 0) {
        even = 1;                   // 0 is written as one digit 0, and 0 is even; the loop below would not run
    }
    while (n > 0) {
        long long d = n % 10;       // viz: digit
        if (d % 2 == 0) {
            even++;                 // viz: even
        } else {
            odd++;                  // viz: odd
        }
        n = n / 10;                 // viz: cut
    }
    cout << even << " " << odd << "\n";   // viz: print
    return 0;
}
