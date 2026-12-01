#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int count = 0;
    for (int x = 1; x <= n; x++) {
        int m = x;
        int s = 0;
        int p = 0;                // a product must start at 1: 0 times anything stays 0
        while (m > 0) {
            int d = m % 10;
            s += d;
            p *= d;
            m /= 10;
        }
        if (s == p) count++;      // s is at least 1 for x >= 1, so this is never true
    }
    cout << count << "\n";
    return 0;
}
