#include <bits/stdc++.h>
using namespace std;

// CUM[m] = days in the months before month m of a year that is not leap
const long long CUM[13] = {0, 0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334};

bool isLeap(long long y) { return y % 4 == 0 && (y % 100 != 0 || y % 400 == 0); }

// day 1 is 1 January of year 1; p full years come before year y
long long dayNumber(long long d, long long m, long long y) {
    long long p = y - 1;
    long long n = 365 * p + p / 4 - p / 100 + p / 400 + CUM[m] + d;
    if (m > 2 && isLeap(y)) n += 1;   // 29 February of this year is already behind us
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
        long long n1 = dayNumber(d1, m1, y1);
        long long n2 = dayNumber(d2, m2, y2);   // viz: numbers
        long long ans = llabs(n2 - n1);
        out += to_string(ans);   // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
