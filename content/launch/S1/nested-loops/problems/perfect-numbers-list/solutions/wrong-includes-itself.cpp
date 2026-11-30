#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int count = 0;
    for (int x = 2; x <= n; x++) {
        int total = 0;
        for (int d = 1; d * d <= x; d++) {     // d = 1 pairs with x / 1 = x, so x itself is added
            if (x % d == 0) {
                total += d;
                if (d != x / d) {
                    total += x / d;
                }
            }
        }
        if (total == x) {                      // total is now more than x, so this never holds
            if (count > 0) {
                cout << " ";
            }
            cout << x;
            count++;
        }
    }
    if (count == 0) {
        cout << "NONE";
    }
    cout << "\n";
    return 0;
}
