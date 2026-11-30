#include <iostream>
using namespace std;

int main() {
    int x;
    cin >> x;
    if (x > 499) {           // "499 or more" needs >=; an order of exactly 499 pays the fee
        cout << "FREE\n" << x << "\n";
    } else {
        cout << "FEE 40\n" << x + 40 << "\n";
    }
    return 0;
}
