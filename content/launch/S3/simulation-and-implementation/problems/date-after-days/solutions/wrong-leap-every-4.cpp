#include <bits/stdc++.h>
using namespace std;

// Bug: the leap rule is only "divisible by 4". 1900, 2100, 2200, 2300 ... get a
// 29 February they do not have, so dates after them come out 1 day early, and
// the weekday count from 1 January 1900 is off as well.
const char* NAMES[7] = {"Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"};
const int MONTH[13] = {0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};

bool isLeap(long long y) { return y % 4 == 0; }
int monthLen(int m, long long y) { return (m == 2 && isLeap(y)) ? 29 : MONTH[m]; }
int yearLen(long long y) { return isLeap(y) ? 366 : 365; }

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        long long day, mon, y, d;
        cin >> day >> mon >> y >> d;
        long long off = day - 1;
        for (int m = 1; m < mon; m++) off += monthLen(m, y);
        long long p = y - 1;
        long long before = 365 * (y - 1900) + p / 4 - 1899 / 4;
        int wd = (int)((before + off + d) % 7);
        long long rest = off + d;
        y += 400 * (rest / 146097);
        rest %= 146097;
        while (rest >= yearLen(y)) { rest -= yearLen(y); y++; }
        int m = 1;
        while (rest >= monthLen(m, y)) { rest -= monthLen(m, y); m++; }
        out += to_string(rest + 1) + " " + to_string(m) + " " + to_string(y) + " " + NAMES[wd] + "\n";
    }
    cout << out;
    return 0;
}
