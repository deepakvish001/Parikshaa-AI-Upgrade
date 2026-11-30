#include <iostream>
using namespace std;

int main() {
    int d, m, y;
    cin >> d >> m >> y;
    bool leap = y % 4 == 0;    // forgets the 100 rule: 1900 becomes a leap year
    bool long31 = m == 1 || m == 3 || m == 5 || m == 7 || m == 8 || m == 10 || m == 12;
    bool short30 = m == 4 || m == 6 || m == 9 || m == 11;
    if (m < 1 || m > 12) {
        cout << "INVALID\n";
    } else {
        int max_day = 28;
        if (long31) max_day = 31;
        if (short30) max_day = 30;
        if (m == 2 && leap) max_day = 29;
        if (d <= max_day) cout << "VALID\n";
        else cout << "INVALID\n";
    }
    return 0;
}
