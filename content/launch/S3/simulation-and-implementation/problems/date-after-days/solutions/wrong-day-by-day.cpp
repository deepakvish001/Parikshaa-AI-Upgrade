#include <bits/stdc++.h>
using namespace std;

// Correct rules, too slow: it turns the calendar 1 day at a time. With d up to
// 10^9 per question that is about 10^9 steps for a single question.
const char* NAMES[7] = {"Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"};
const int MONTH[13] = {0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};

bool isLeap(long long y) { return y % 4 == 0 && (y % 100 != 0 || y % 400 == 0); }
int monthLen(int m, long long y) { return (m == 2 && isLeap(y)) ? 29 : MONTH[m]; }

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        long long day, mon, y, d;
        cin >> day >> mon >> y >> d;
        long long p = y - 1;
        long long before = 365 * (y - 1900) + (p / 4 - p / 100 + p / 400) - (1899 / 4 - 1899 / 100 + 1899 / 400);
        for (int m = 1; m < mon; m++) before += monthLen(m, y);
        int wd = (int)((before + day - 1 + d) % 7);
        for (long long i = 0; i < d; i++) {
            day++;
            if (day > monthLen((int)mon, y)) {
                day = 1;
                mon++;
                if (mon > 12) { mon = 1; y++; }
            }
        }
        out += to_string(day) + " " + to_string(mon) + " " + to_string(y) + " " + NAMES[wd] + "\n";
    }
    cout << out;
    return 0;
}
