#include <bits/stdc++.h>
using namespace std;

// Tempting: "a leap year is every 4th year". It forgets that 1900, 2100, ... are not leap
// (divisible by 100 but not by 400), so it counts too many leap days across such a year.
const long long CUM[13] = {0, 0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334};

long long dayNumber(long long d, long long m, long long y) {
    long long p = y - 1;
    long long n = 365 * p + p / 4 + CUM[m] + d;
    if (m > 2 && y % 4 == 0) n += 1;
    return n;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        long long d1, m1, y1, d2, m2, y2;
        cin >> d1 >> m1 >> y1 >> d2 >> m2 >> y2;
        out += to_string(llabs(dayNumber(d2, m2, y2) - dayNumber(d1, m1, y1)));
        out += '\n';
    }
    cout << out;
    return 0;
}
