#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    char z;
    int g;
    cin >> z >> g;                   // viz: read
    bool valid = true;
    int base = 0;
    switch (z) {                     // viz: zone
        case 'A': base = 40; break;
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
        steps = (over + 499) / 500;  // viz: steps
    }
    int ans = base + 10 * steps;     // viz: total
    cout << ans << "\n";             // viz: print
    return 0;
}
