#include <bits/stdc++.h>
using namespace std;

// Move to 1 January of the start year, jump whole 400-year cycles (146097 days),
// then walk at most 400 years and 12 months. Every value fits in int, but long long
// costs nothing here.
const char* NAMES[7] = {"Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"};
const int MONTH[13] = {0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};
const long long CYCLE = 146097;

bool isLeap(long long y) { return y % 4 == 0 && (y % 100 != 0 || y % 400 == 0); }
int monthLen(int m, long long y) { return (m == 2 && isLeap(y)) ? 29 : MONTH[m]; }
int yearLen(long long y) { return isLeap(y) ? 366 : 365; }
long long daysBeforeYear(long long y) {
    long long p = y - 1;
    long long leaps = (p / 4 - p / 100 + p / 400) - (1899 / 4 - 1899 / 100 + 1899 / 400);
    return 365 * (y - 1900) + leaps;
}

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
        int wd = (int)((daysBeforeYear(y) + off + d) % 7);
        long long rest = off + d;
        y += 400 * (rest / CYCLE);
        rest %= CYCLE;                                                         // viz: jump
        while (rest >= yearLen(y)) {
            rest -= yearLen(y);
            y++;                                                               // viz: year
        }
        int m = 1;
        while (rest >= monthLen(m, y)) {
            rest -= monthLen(m, y);
            m++;                                                               // viz: month
        }
        out += to_string(rest + 1) + " " + to_string(m) + " " + to_string(y) + " " + NAMES[wd] + "\n";  // viz: answer
    }
    cout << out;
    return 0;
}
