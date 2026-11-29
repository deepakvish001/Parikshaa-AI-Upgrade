#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;                // up to 10^18: needs 64 bits
    cin >> n;                   // viz: read
    long long rev = 0;          // the reverse can have 18 digits too: also 64 bits
    while (n > 0) {
        int d = n % 10;         // viz: digit
        rev = rev * 10 + d;     // viz: build
        n = n / 10;             // viz: cut
    }
    cout << rev << "\n";        // viz: print
    return 0;
}
