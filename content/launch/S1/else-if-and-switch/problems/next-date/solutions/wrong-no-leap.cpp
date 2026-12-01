#include <iostream>
using namespace std;

int main() {
    int d, m, y;
    cin >> d >> m >> y;
    int max_day = 0;
    switch (m) {
        case 1: case 3: case 5: case 7: case 8: case 10: case 12:
            max_day = 31;
            break;
        case 4: case 6: case 9: case 11:
            max_day = 30;
            break;
        case 2:
            max_day = 28;      // February always 28: the leap year rule is missing
            break;
    }
    if (d < max_day) {
        d = d + 1;
    } else {
        d = 1;
        if (m == 12) {
            m = 1;
            y = y + 1;
        } else {
            m = m + 1;
        }
    }
    cout << d << " " << m << " " << y << "\n";
    return 0;
}
