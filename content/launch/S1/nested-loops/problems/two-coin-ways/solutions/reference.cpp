#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int a, x, y;
    cin >> a >> x >> y;                      // viz: read
    int count = 0;
    for (int p = 0; p * x <= a; p++) {
        int rest = a - p * x;
        if (rest % y == 0) {
            count++;                         // viz: found
        }
    }
    cout << count << "\n";                   // viz: print
    return 0;
}
