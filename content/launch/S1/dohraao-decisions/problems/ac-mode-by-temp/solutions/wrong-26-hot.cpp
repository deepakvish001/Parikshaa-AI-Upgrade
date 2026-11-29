#include <iostream>
using namespace std;

int main() {
    int t;
    cin >> t;
    if (t < 18) {
        cout << "COLD\n";
    } else if (t < 26) {            // < instead of <=: 26 itself falls through to HOT
        cout << "PLEASANT\n";
    } else {
        cout << "HOT\n";
    }
    return 0;
}
