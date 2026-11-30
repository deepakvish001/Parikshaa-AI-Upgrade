#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;                                  // viz: read
    int count = 0;
    for (int x = 1; x <= n; x++) {
        int m = x;                             // a copy: the bit loop destroys it
        int rev = 0;
        while (m > 0) {
            rev = rev * 2 + m % 2;             // move the last bit of m to the end of rev
            m /= 2;
        }
        if (rev == x) {                        // viz: reversed
            count++;                           // viz: count
        }
    }
    cout << count << "\n";                     // viz: answer
    return 0;
}
