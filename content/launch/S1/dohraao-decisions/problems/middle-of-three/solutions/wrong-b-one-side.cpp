#include <iostream>
using namespace std;

int main() {
    int a, b, c;
    cin >> a >> b >> c;
    if ((b < a && a < c) || (c < a && a < b)) {
        cout << a << "\n";
    } else if (a < b && b < c) {    // only 1 order for b: c < b < a is forgotten, so c is printed
        cout << b << "\n";
    } else {
        cout << c << "\n";
    }
    return 0;
}
