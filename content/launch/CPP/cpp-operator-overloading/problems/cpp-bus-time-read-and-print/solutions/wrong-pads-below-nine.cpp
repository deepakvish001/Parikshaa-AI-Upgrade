#include <iostream>
#include <sstream>
using namespace std;

struct BusTime {
    int hour = 0;
    int minute = 0;
};

istream& operator>>(istream& in, BusTime& t) {
    char colon;
    in >> t.hour >> colon >> t.minute;
    return in;
}

ostream& operator<<(ostream& out, const BusTime& t) {
    out << (t.hour < 9 ? "0" : "") << t.hour << ':' << (t.minute < 9 ? "0" : "") << t.minute;
    return out;
}

int main() {
    int q;
    cin >> q;
    while (q--) {
        BusTime a, b;
        cin >> a >> b;
        ostringstream line;
        line << a << " to " << b;
        int gap = b.hour * 60 + b.minute - (a.hour * 60 + a.minute);
        if (gap < 0) gap += 1440;
        cout << line.str() << ' ' << gap << '\n';
    }
    return 0;
}
