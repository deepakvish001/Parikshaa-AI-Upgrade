#include <iostream>
using namespace std;

int main() {
    int x, y;
    cin >> x >> y;
    int q;
    if (x > 0) {
        if (y > 0) {
            q = 1;
        } else {
            q = 4;
        }
    } else {
        q = 2;              // on the left side it tests only x and never looks at y
    }
    cout << q << "\n";
    return 0;
}
