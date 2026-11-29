#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    // < and > instead of <= and >=: the lift "stops before" floor b, so b is never printed
    if (a <= b) {
        for (int f = a; f < b; f++) {
            if (f != a) cout << " ";
            cout << f;
        }
    } else {
        for (int f = a; f > b; f--) {
            if (f != a) cout << " ";
            cout << f;
        }
    }
    cout << "\n";
    return 0;
}
