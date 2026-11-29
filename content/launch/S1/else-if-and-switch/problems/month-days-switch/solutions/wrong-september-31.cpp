#include <iostream>
using namespace std;

int main() {
    int m, y;
    cin >> m >> y;
    bool leap = (y % 4 == 0 && y % 100 != 0) || y % 400 == 0;
    int days = 0;
    switch (m) {
        case 1: case 3: case 5: case 7: case 8: case 9: case 10: case 12:   // 9 (September) is in the wrong group
            days = 31;
            break;
        case 4: case 6: case 11:
            days = 30;
            break;
        case 2:
            days = leap ? 29 : 28;
            break;
    }
    cout << days << "\n";
    return 0;
}
