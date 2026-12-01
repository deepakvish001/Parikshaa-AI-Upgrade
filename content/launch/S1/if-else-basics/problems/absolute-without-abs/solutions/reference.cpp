#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long x;
    cin >> x;                           // viz: read
    if (x < 0) {                        // viz: check
        x = -x;                         // viz: flip
    }
    cout << x << "\n";                  // viz: print
    return 0;
}
