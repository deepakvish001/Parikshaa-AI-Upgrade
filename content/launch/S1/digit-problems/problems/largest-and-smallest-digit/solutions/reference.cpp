#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;                // up to 10^18: needs 64 bits
    cin >> n;                   // viz: read
    int largest = 0;            // a digit is never below 0
    int smallest = 9;           // a digit is never above 9
    if (n == 0) {
        smallest = 0;           // 0 is one digit 0, but the loop below would not run for it
    }
    while (n > 0) {
        int d = n % 10;         // viz: digit
        if (d > largest) {
            largest = d;        // viz: big
        }
        if (d < smallest) {
            smallest = d;       // viz: small
        }
        n = n / 10;             // viz: cut
    }
    cout << largest << " " << smallest << "\n";   // viz: print
    return 0;
}
