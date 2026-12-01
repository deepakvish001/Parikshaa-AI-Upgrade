#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int x, y;
    cin >> x >> y;                          // viz: read
    int q;
    if (x > 0) {                            // viz: check-x
        if (y > 0) {
            q = 1;
        } else {
            q = 4;
        }
    } else {
        if (y > 0) {                        // viz: check-y
            q = 2;                          // viz: pick
        } else {
            q = 3;
        }
    }
    cout << q << "\n";                      // viz: print
    return 0;
}
