#include <iostream>
using namespace std;

int main() {
    long long n;
    cin >> n;
    for (long long d = 2; d * d <= n; d++) {
        if (n % d == 0) {
            cout << d << "\n";   // prints only when a divisor is found
            break;
        }
    }
    // no fallback: for a prime n nothing is printed
    return 0;
}
