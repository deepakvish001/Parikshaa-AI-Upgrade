#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;                        // up to 10^18: needs 64 bits
    cin >> n;                           // viz: read
    long long result = 0;               // the new number, built from the right
    long long place = 1;                // where the next kept digit goes: 1, 10, 100, ...
    while (n > 0) {
        long long d = n % 10;           // viz: digit
        if (d != 0) {
            result = result + d * place;
            place = place * 10;         // viz: add
        }
        n = n / 10;                     // viz: cut
    }
    cout << result << "\n";             // viz: print
    return 0;
}
