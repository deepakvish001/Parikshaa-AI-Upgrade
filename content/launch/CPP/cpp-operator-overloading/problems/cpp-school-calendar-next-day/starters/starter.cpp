#include <iostream>
using namespace std;

struct Date {
    int day, month, year;
};

// Write the prefix and the postfix operator++ for Date here.
Date& operator++(Date& d) { return d; }
Date operator++(Date& d, int) { return d; }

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
