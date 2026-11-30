#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long b, x;
    cin >> b >> x;                  // x can have 18 digits: 64-bit
    long long value = 0;
    long long place = 1;            // viz: start
    while (x > 0) {
        long long d = x % 10;       // viz: digit
        value = value + d * place;  // viz: add
        place = place * b;          // viz: place
        x = x / 10;
    }
    cout << value << "\n";          // viz: print
    return 0;
}
