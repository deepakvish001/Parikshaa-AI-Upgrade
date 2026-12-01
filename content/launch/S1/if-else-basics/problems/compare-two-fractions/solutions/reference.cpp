#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long a, b, c, d;
    cin >> a >> b >> c >> d;                // viz: read
    long long left = a * d;                 // viz: left
    long long right = c * b;                // viz: right
    if (left > right) {
        cout << "FIRST" << "\n";            // viz: print
    } else {
        if (right > left) {
            cout << "SECOND" << "\n";
        } else {
            cout << "EQUAL" << "\n";
        }
    }
    return 0;
}
