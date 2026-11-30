#include <iostream>
using namespace std;

int main() {
    int d, h;
    cin >> d >> h;
    if (d > 6 || h == 1) {          // d > 6 is only Sunday: Saturday (6) is missed
        cout << "OFF\n";
    } else {
        cout << "WORK\n";
    }
    return 0;
}
