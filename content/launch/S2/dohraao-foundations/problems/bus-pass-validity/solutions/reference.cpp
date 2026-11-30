#include <bits/stdc++.h>
using namespace std;

const int DAYS[13] = {0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};
int yearStart[101];  // yearStart[k] = days before 1 January of year 2000 + k

bool isLeap(int y) { return (y % 4 == 0 && y % 100 != 0) || y % 400 == 0; }

int daysInMonth(int m, int y) {
    if (m == 2 && isLeap(y)) return 29;
    return DAYS[m];
}

// The position of a date counted from 1 January 2000, which is day 1.
int dayNumber(int d, int m, int y) {
    int total = yearStart[y - 2000];
    for (int month = 1; month < m; month++) total += daysInMonth(month, y);
    return total + d;
}

// "DD-MM-YYYY" -> day, month, year, cut by fixed positions.
void parseDate(const string& text, int& d, int& m, int& y) {
    d = stoi(text.substr(0, 2));
    m = stoi(text.substr(3, 2));
    y = stoi(text.substr(6, 4));
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    for (int k = 1; k <= 100; k++) yearStart[k] = yearStart[k - 1] + (isLeap(2000 + k - 1) ? 366 : 365);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string issue, today;
        cin >> issue >> today;
        int d1, m1, y1, d2, m2, y2;
        parseDate(issue, d1, m1, y1);
        parseDate(today, d2, m2, y2);
        int issueDay = dayNumber(d1, m1, y1);  // viz: issue
        int todayDay = dayNumber(d2, m2, y2);  // viz: today
        int gap = todayDay - issueDay;
        string verdict = gap <= 30 ? "VALID" : "EXPIRED";
        out += verdict + '\n';  // viz: verdict
    }
    cout << out;
    return 0;
}
