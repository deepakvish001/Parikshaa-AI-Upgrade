#include <iostream>
using namespace std;

int main() {
    long long a, b;
    cin >> a >> b;
    // the sign rules, but 0 is treated like a negative number
    if (a > 0) {
        if (b > 0) {
            cout << "POSITIVE" << "\n";
        } else {
            cout << "NEGATIVE" << "\n";
        }
    } else {
        if (b > 0) {
            cout << "NEGATIVE" << "\n";
        } else {
            cout << "POSITIVE" << "\n";
        }
    }
    return 0;
}
