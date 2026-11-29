#include <iostream>
using namespace std;

int main() {
    char a, b;
    cin >> a >> b;
    // no check for equal moves: R R falls into the else and prints SECOND
    if ((a == 'R' && b == 'S') || (a == 'P' && b == 'R') || (a == 'S' && b == 'P')) {
        cout << "FIRST\n";
    } else {
        cout << "SECOND\n";
    }
    return 0;
}
