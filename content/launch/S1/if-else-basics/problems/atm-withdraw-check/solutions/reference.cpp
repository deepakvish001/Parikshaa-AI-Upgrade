#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long b, w;
    cin >> b >> w;                      // viz: read
    if (w <= b) {                       // viz: check
        long long left = b - w;         // viz: left
        cout << left << "\n";          // viz: print
    } else {
        cout << "INSUFFICIENT" << "\n";
    }
    return 0;
}
