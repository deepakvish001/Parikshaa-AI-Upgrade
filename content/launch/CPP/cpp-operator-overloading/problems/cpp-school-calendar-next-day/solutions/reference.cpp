#include <iostream>
using namespace std;

struct Date {
    int day, month, year;
};

int daysIn(int month, int year) {
    int days[] = {31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};
    bool leap = year % 400 == 0 || (year % 4 == 0 && year % 100 != 0);
    if (month == 2 && leap) return 29;
    return days[month - 1];
}

Date& operator++(Date& d) {
    d.day++;
    if (d.day > daysIn(d.month, d.year)) {
        d.day = 1;
        d.month++;
        if (d.month > 12) {
            d.month = 1;
            d.year++;
        }
    }
    return d;
}

Date operator++(Date& d, int) {
    Date before = d;
    ++d;
    return before;
}

void show(const Date& d) {
    cout << d.day << '/' << d.month << '/' << d.year;
}

int main() {
    int q;
    cin >> q;
    while (q--) {
        Date d;
        cin >> d.day >> d.month >> d.year;
        Date old = d++;
        show(old);
        cout << ' ';
        show(d);
        ++(++d);
        cout << ' ';
        show(d);
        cout << '\n';
    }
    return 0;
}
