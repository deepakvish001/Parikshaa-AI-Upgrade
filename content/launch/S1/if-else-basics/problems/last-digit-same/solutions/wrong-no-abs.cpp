#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    if (a % 10 == b % 10) {        // for a negative number, % 10 is negative: -472 % 10 is -2, not 2
        cout << "SAME" << "\n";
    } else {
        cout << "DIFFERENT" << "\n";
    }
    return 0;
}
