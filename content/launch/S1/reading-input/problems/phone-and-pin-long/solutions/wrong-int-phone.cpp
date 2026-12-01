#include <iostream>
using namespace std;

int main() {
    int phone = 0, pin = 0;   // phone is too big for int: the read fails
    cin >> phone >> pin;
    cout << "Phone: " << phone << "\n";
    cout << "PIN: " << pin << "\n";
    return 0;
}
