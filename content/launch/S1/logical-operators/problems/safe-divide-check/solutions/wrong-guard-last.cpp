#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    // the guard is on the wrong side: a % b runs first, and for b = 0 the program crashes
    if (a % b == 0 && b != 0) {
        cout << "YES\n";
    } else {
        cout << "NO\n";
    }
    return 0;
}
