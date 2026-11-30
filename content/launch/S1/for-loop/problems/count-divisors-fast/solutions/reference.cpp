#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    cin >> n;                                        // viz: read
    int count = 0;
    for (long long i = 1; i * i <= n; i++) {
        if (n % i == 0) {                            // viz: try
            if (i == n / i) {
                count += 1;                          // viz: square
            } else {
                count += 2;                          // viz: pair
            }
        }
    }
    cout << count << "\n";                           // viz: print
    return 0;
}
