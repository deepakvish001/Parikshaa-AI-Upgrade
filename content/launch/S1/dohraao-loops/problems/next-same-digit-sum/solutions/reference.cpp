#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;                                  // viz: read
    int target = 0;
    int x = n;                                 // a copy: the digit loop destroys it
    while (x > 0) {
        target += x % 10;
        x /= 10;
    }
    int m = n + 1;                             // viz: target
    while (true) {
        int s = 0;
        x = m;                                 // a copy of m, so m itself stays safe
        while (x > 0) {
            s += x % 10;
            x /= 10;
        }
        if (s == target) {                     // viz: check
            break;
        }
        m++;
    }
    cout << m << "\n";                         // viz: answer
    return 0;
}
