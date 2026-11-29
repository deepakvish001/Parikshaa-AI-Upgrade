#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    cin >> n;                            // viz: read
    int rounds = 0;
    while (n >= 10) {                    // outer loop: one round per digit sum
        long long s = 0;
        while (n > 0) {                  // inner loop: add up the digits of n
            s = s + n % 10;
            n = n / 10;
        }
        n = s;
        rounds++;                        // viz: round
    }
    cout << rounds << " " << n << "\n";  // viz: print
    return 0;
}
