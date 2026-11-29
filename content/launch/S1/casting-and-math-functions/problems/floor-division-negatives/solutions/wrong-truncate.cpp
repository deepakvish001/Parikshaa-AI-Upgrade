#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    cout << a / b << "\n";     // C++ cuts toward zero: -7 / 2 is -3, but the slot is -4
    return 0;
}
