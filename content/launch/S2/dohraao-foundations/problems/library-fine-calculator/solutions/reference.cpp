#include <bits/stdc++.h>
using namespace std;

const int FREE_DAYS = 14;
const int CHEAP_DAYS = 16;  // late days 1..16 are days 15..30 of the loan, at 2 rupees
const int MONTH_DAYS[12] = {31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};

bool isLeap(int y) {
    return y % 4 == 0 && (y % 100 != 0 || y % 400 == 0);
}

// "DD-MM-YYYY" -> the number of days from 01-01-2000 to this date.
int dayNumber(const string &text) {
    int dd = stoi(text.substr(0, 2)), mm = stoi(text.substr(3, 2)), yyyy = stoi(text.substr(6, 4));
    int days = 0;
    for (int y = 2000; y < yyyy; y++) days += isLeap(y) ? 366 : 365;
    for (int m = 1; m < mm; m++) {
        days += MONTH_DAYS[m - 1];
        if (m == 2 && isLeap(yyyy)) days += 1;
    }
    return days + dd - 1;
}

int fineFor(int borrowed) {
    int late = borrowed - FREE_DAYS;
    if (late <= 0) return 0;
    int cheap = late < CHEAP_DAYS ? late : CHEAP_DAYS;
    return 2 * cheap + 5 * (late - cheap);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string issue, back;
        cin >> issue >> back;
        // The issue day itself is not a borrowed day: 01-03 to 10-03 is 9 days.
        int borrowed = dayNumber(back) - dayNumber(issue);  // viz: days
        int fine = fineFor(borrowed);
        out += to_string(fine);  // viz: fine
        out += '\n';
    }
    cout << out;
    return 0;
}
