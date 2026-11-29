#include <iostream>
using namespace std;

int main() {
    char z;
    int g;
    cin >> z >> g;
    bool valid = true;
    int base = 0;
    switch (z) {
        case 'A': base = 40;            // no break: zone A falls through and gets the zone B charge
        case 'B': base = 60; break;
        case 'C': base = 90; break;
        default: valid = false;
    }
    if (!valid) {
        cout << "INVALID\n";
        return 0;
    }
    int over = g - 500;
    int steps = 0;
    if (over > 0) {
        steps = (over + 499) / 500;
    }
    cout << base + 10 * steps << "\n";
    return 0;
}
