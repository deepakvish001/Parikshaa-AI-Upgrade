#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;                                // viz: read-t
    for (int tc = 1; tc <= t; tc++) {
        int a, b;
        cin >> a >> b;                       // viz: read-ab
        int count = 0;                       // viz: reset
        for (int x = a; x <= b; x++) {
            if (x < 2) continue;             // 1 is not prime
            bool isPrime = true;
            for (int d = 2; d * d <= x; d++) {
                if (x % d == 0) {
                    isPrime = false;
                    break;                   // leaves only the inner loop
                }
            }
            if (isPrime) {
                count++;                     // viz: found
            }
        }
        cout << count << "\n";               // viz: print
    }
    return 0;
}
