#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    if (a < b) {             // the comparison points the wrong way: this prints the smaller one
        cout << a << "\n";
    } else {
        cout << b << "\n";
    }
    return 0;
}
