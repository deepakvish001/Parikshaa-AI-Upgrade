#include <iostream>
using namespace std;

int main() {
    long long a, b, c, d;
    cin >> a >> b >> c >> d;
    long long left = a * d;
    long long right = c * b;
    if (left > right) {
        cout << "SECOND" << "\n";     // the two words are in the wrong blocks
    } else {
        if (right > left) {
            cout << "FIRST" << "\n";
        } else {
            cout << "EQUAL" << "\n";
        }
    }
    return 0;
}
