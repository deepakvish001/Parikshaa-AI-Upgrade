#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                        // viz: read
    int count = 0;
    for (int x = 2; x <= n; x++) {
        bool isPrime = true;
        for (int d = 2; d * d <= x; d++) {
            if (x % d == 0) {
                isPrime = false;                     // viz: divisor
                break;
            }
        }
        if (isPrime) {
            count++;                                 // viz: prime
        }
    }
    cout << count << "\n";                           // viz: print
    return 0;
}
