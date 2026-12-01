#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                        // viz: read
    int p, q = 0;
    for (p = 2; p <= n / 2; p++) {
        q = n - p;
        bool pPrime = true;
        for (int d = 2; d * d <= p; d++) {
            if (p % d == 0) {
                pPrime = false;                      // viz: p-divisor
                break;
            }
        }
        if (!pPrime) {
            continue;
        }
        bool qPrime = true;
        for (int d = 2; d * d <= q; d++) {
            if (q % d == 0) {
                qPrime = false;                      // viz: q-divisor
                break;
            }
        }
        if (qPrime) {
            break;                                   // viz: found
        }
    }
    cout << p << " " << q << "\n";                   // viz: print
    return 0;
}
