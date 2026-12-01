#include <iostream>
using namespace std;

int main() {
    int n;                        // 32 bits: a bill number above 2147483647 does not fit, the read fails
    cin >> n;
    int total = 0;
    while (n > 0) {
        int d = n % 10;
        if (d % 2 == 0) {
            total += d;
        }
        n /= 10;
    }
    cout << total << "\n";
    return 0;
}
