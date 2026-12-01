#include <iostream>
using namespace std;

int main() {
    long long n;
    cin >> n;                                // viz: read
    long long total = 0;
    while (n > 0) {
        long long d = n % 10;                // viz: digit
        if (d % 2 == 0) {
            total += d;                      // viz: add
        }
        n /= 10;
    }
    cout << total << "\n";                   // viz: print
    return 0;
}
