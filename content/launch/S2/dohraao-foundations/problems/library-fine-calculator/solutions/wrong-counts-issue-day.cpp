#include <bits/stdc++.h>
using namespace std;

// Wrong: counts the issue day as a borrowed day too (return - issue + 1),
// so a book kept exactly 14 days is fined for a 15th day.
bool isLeap(int y) { return y % 4 == 0 && (y % 100 != 0 || y % 400 == 0); }

int dayNumber(const string &s) {
    static const int md[12] = {31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};
    int dd = stoi(s.substr(0, 2)), mm = stoi(s.substr(3, 2)), yy = stoi(s.substr(6, 4));
    int days = 0;
    for (int y = 2000; y < yy; y++) days += isLeap(y) ? 366 : 365;
    for (int m = 1; m < mm; m++) days += md[m - 1] + ((m == 2 && isLeap(yy)) ? 1 : 0);
    return days + dd - 1;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        string a, b;
        cin >> a >> b;
        int borrowed = dayNumber(b) - dayNumber(a) + 1;
        int late = borrowed - 14;
        int fine = 0;
        if (late > 0) fine = 2 * min(late, 16) + 5 * max(0, late - 16);
        cout << fine << '\n';
    }
    return 0;
}
