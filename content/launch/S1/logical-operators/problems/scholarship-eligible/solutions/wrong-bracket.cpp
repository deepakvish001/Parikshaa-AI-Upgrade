#include <iostream>
using namespace std;

int main() {
    int m, y, s;
    cin >> m >> y >> s;
    // brackets in the wrong place: now m >= 85 is needed on the sports path too
    if (m >= 85 && (y <= 250000 || s == 1) && m >= 60) {
        cout << "ELIGIBLE\n";
    } else {
        cout << "NOT ELIGIBLE\n";
    }
    return 0;
}
