#include <iostream>
using namespace std;

int main() {
    int d, h;
    cin >> d >> h;
    if (d == 6 || 7 || h == 1) {    // "|| 7" is not "|| d == 7": 7 alone is non-zero, so always true
        cout << "OFF\n";
    } else {
        cout << "WORK\n";
    }
    return 0;
}
