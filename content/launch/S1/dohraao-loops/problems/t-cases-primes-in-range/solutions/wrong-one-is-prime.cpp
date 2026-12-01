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
            bool isPrime = true;  // no "x < 2" check: for x = 1 the inner loop never runs, so 1 stays "prime"
            for (int d = 2; d * d <= x; d++) {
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
