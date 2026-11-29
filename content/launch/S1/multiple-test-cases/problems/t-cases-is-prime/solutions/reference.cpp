#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;                                 // viz: read-t
    while (t--) {
        int n;
        cin >> n;                             // viz: read-n
        bool prime = (n >= 2);                // fresh for every case; 1 is not prime
        for (int d = 2; d * d <= n; d++) {    // d * d stays below 2^31 - 1 for n <= 10^9
            if (n % d == 0) {
                prime = false;                // viz: divisor
                break;
            }
        }
        cout << (prime ? "YES" : "NO") << "\n";   // viz: answer
    }
    return 0;
}
