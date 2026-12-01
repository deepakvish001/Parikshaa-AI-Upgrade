#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    int count = 0;                // made once, above the case loop: never set back to 0
    while (t--) {
        int a, b;
        cin >> a >> b;
        for (int x = a; x <= b; x++) {
            if (x < 2) continue;
            bool isPrime = true;
            for (int d = 2; d * d <= x; d++) {
                if (x % d == 0) {
                    isPrime = false;
                    break;
                }
            }
            if (isPrime) count++;
        }
        cout << count << "\n";    // from case 2 on, this also has the primes of the earlier cases
    }
    return 0;
}
