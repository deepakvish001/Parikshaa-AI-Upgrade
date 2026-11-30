#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;                        // up to 10^18: needs 64 bits
    cin >> n;                           // viz: read
    long long last = n % 10;            // viz: last
    while (n >= 10) {                   // stop when only 1 digit is left
        n = n / 10;                     // viz: cut
    }
    long long first = n;                // viz: first
    cout << first + last << "\n";       // viz: print
    return 0;
}
