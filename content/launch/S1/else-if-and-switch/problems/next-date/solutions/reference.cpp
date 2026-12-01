#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int d, m, y;
    cin >> d >> m >> y;                                                // viz: read
    bool leap = (y % 4 == 0 && y % 100 != 0) || y % 400 == 0;          // viz: leap
    int max_day = 0;
    switch (m) {
        case 1: case 3: case 5: case 7: case 8: case 10: case 12:
            max_day = 31;                                              // viz: len
            break;
        case 4: case 6: case 9: case 11:
            max_day = 30;
            break;
        case 2:
            max_day = leap ? 29 : 28;
            break;
    }
    if (d < max_day) {
        d = d + 1;
    } else {
        d = 1;
        if (m == 12) {
            m = 1;
            y = y + 1;                                                 // viz: roll
        } else {
            m = m + 1;
        }
    }
    cout << d << " " << m << " " << y << "\n";                         // viz: print
    return 0;
}
