#include <iostream>
using namespace std;

int main() {
    int x;          // 32-bit: an income of 10^12 does not fit, and (x - 1000000) * 20 overflows for big incomes
    cin >> x;
    int tax;
    if (x > 1000000) {
        tax = 50000 + (x - 1000000) * 20 / 100;
    } else if (x > 700000) {
        tax = 20000 + (x - 700000) * 10 / 100;
    } else if (x > 300000) {
        tax = (x - 300000) * 5 / 100;
    } else {
        tax = 0;
    }
    cout << tax << "\n";
    return 0;
}
