#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int target = 0;
    int x = n;
    while (x > 0) {
        target += x % 10;
        x /= 10;
    }
    int m = n + 1;
    while (true) {
        int s = 0;
        while (m > 0) {           // takes the digits of m itself: after this loop m is 0
            s += m % 10;
            m /= 10;
        }
        if (s == target) break;
        m++;                      // m is 0 here, so the search goes 1, 1, 1, ... and never moves on
    }
    cout << m << "\n";
    return 0;
}
