#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;                // up to 10^18: needs 64 bits
    cin >> n;                   // viz: read
    int total = 0;              // at most 18 nines = 162, so int is enough
    while (n > 0) {
        int d = n % 10;         // viz: digit
        total = total + d;      // viz: add
        n = n / 10;             // viz: cut
    }
    cout << total << "\n";      // viz: print
    return 0;
}
