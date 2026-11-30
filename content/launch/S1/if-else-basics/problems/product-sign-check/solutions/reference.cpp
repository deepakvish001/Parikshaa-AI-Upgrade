#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long a, b;
    cin >> a >> b;                          // viz: read
    long long p = a * b;                    // viz: product
    if (p > 0) {
        cout << "POSITIVE" << "\n";         // viz: print
    } else {
        if (p < 0) {
            cout << "NEGATIVE" << "\n";
        } else {
            cout << "ZERO" << "\n";
        }
    }
    return 0;
}
