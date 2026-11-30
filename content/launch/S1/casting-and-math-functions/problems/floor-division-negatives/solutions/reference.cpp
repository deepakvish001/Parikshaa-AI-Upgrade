#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int a, b;
    cin >> a >> b;                          // viz: read
    int r = (a % b + b) % b;                // viz: rem
    int q = (a - r) / b;                    // viz: floor
    cout << q << "\n";                      // viz: print
    return 0;
}
