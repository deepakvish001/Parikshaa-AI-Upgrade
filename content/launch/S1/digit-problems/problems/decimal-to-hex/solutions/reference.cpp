#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;                        // up to 10^18: needs 64 bits
    cin >> n;                           // viz: read
    long long p = 1;
    while (p * 16 <= n) {               // the biggest place value that is <= n
        p = p * 16;                     // viz: grow
    }
    while (p > 0) {
        long long d = n / p;            // viz: digit
        if (d < 10) cout << d;
        else cout << (char)('A' + d - 10);   // 10 to 15 become A to F
        n = n % p;                      // viz: rest
        p = p / 16;                     // viz: move
    }
    cout << "\n";
    return 0;
}
