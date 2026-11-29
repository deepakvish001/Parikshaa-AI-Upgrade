#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    if (a > b) {
        cout << a << "\n";
    }
    if (b > a) {             // when a == b neither if is true, so nothing is printed
        cout << b << "\n";
    }
    return 0;
}
