#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    for (int p = 2; p <= n / 2; p++) {
        int q = n - p;
        bool pPrime = true;
        for (int d = 2; d * d <= p; d++) {
            if (p % d == 0) {
                pPrime = false;
                break;               // these breaks leave only the d loops
            }
        }
        bool qPrime = true;
        for (int d = 2; d * d <= q; d++) {
            if (q % d == 0) {
                qPrime = false;
                break;
            }
        }
        if (pPrime && qPrime) {
            cout << p << " " << q << "\n";   // no break here: every pair is printed
        }
    }
    return 0;
}
