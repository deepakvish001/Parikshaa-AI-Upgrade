#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long phone;   // up to 9999999999: too big for int
    int pin;
    cin >> phone;                              // viz: read-phone
    cin >> pin;                                // viz: read-pin
    cout << "Phone: " << phone << "\n";        // viz: print-phone
    cout << "PIN: " << pin << "\n";            // viz: print-pin
    return 0;
}
