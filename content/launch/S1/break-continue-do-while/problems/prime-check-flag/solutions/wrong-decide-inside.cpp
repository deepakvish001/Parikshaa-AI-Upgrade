#include <iostream>
using namespace std;

int main() {
    long long n;
    cin >> n;
    if (n == 1) {
        cout << "NOT PRIME\n";
        return 0;
    }
    for (long long d = 2; d * d <= n; d++) {
        if (n % d == 0) {
            cout << "NOT PRIME\n";
            break;
        } else {
            cout << "PRIME\n";   // decides from one d only: 35 is "PRIME" because 2 does not divide it
            break;
        }
    }
    return 0;                    // and for 2 or 3 the loop never runs, so nothing is printed
}
