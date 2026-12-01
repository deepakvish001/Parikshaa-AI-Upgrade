#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;                // up to 10^18: needs 64 bits
    cin >> n;                   // viz: read
    long long prod = 1;         // up to 9^18, about 1.5 * 10^17: needs 64 bits too
    while (n > 0) {
        long long d = n % 10;   // viz: digit
        prod = prod * d;        // viz: multiply
        n = n / 10;             // viz: cut
    }
    cout << prod << "\n";       // viz: print
    return 0;
}
