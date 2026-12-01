#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int a, b;
        cin >> a >> b;
        int count = 0;
        for (int x = a; x <= b; x++) {
            if (x < 2) continue;
            bool isPrime = true;
            for (int d = 2; d * d < x; d++) {   // < instead of <=: for 4, 9, 25, ... the divisor d = sqrt(x) is never tried
                if (x % d == 0) {
                    isPrime = false;
                    break;
                }
            }
            if (isPrime) count++;
        }
        cout << count << "\n";
    }
    return 0;
}
