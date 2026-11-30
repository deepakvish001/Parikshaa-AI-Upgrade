#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, y;
    cin >> m >> y;                                              // viz: read
    bool leap = (y % 4 == 0 && y % 100 != 0) || y % 400 == 0;   // viz: leap
    int days = 0;
    switch (m) {                                                // viz: group
        case 1: case 3: case 5: case 7: case 8: case 10: case 12:
            days = 31;              // the empty labels above fall through to here on purpose
            break;
        case 4: case 6: case 9: case 11:
            days = 30;
            break;
        case 2:
            days = leap ? 29 : 28;
            break;
    }
    cout << days << "\n";                                       // viz: print
    return 0;
}
