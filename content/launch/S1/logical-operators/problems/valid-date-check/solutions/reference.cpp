#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int d, m, y;
    cin >> d >> m >> y;                                                // viz: read
    bool leap = (y % 4 == 0 && y % 100 != 0) || y % 400 == 0;          // viz: leap
    bool long31 = m == 1 || m == 3 || m == 5 || m == 7 || m == 8 || m == 10 || m == 12;
    bool short30 = m == 4 || m == 6 || m == 9 || m == 11;              // viz: month
    string ans;
    if (m < 1 || m > 12) {
        ans = "INVALID";
    } else {
        int max_day = 28;
        if (long31) {
            max_day = 31;
        }
        if (short30) {
            max_day = 30;
        }
        if (m == 2 && leap) {
            max_day = 29;                                              // viz: feb
        }
        if (d <= max_day) {                                            // viz: day
            ans = "VALID";
        } else {
            ans = "INVALID";
        }
    }
    cout << ans << "\n";                                               // viz: print
    return 0;
}
