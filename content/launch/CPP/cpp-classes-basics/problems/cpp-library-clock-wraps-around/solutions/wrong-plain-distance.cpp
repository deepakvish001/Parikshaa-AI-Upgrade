#include <iostream>
#include <string>
using namespace std;

class Clock {
    int now;

    static int wrap(long long value) {
        return static_cast<int>((value % 1440 + 1440) % 1440);
    }

public:
    Clock(long long hours, long long minutes) : now(wrap(hours % 24 * 60 + minutes % 1440)) {}
    Clock later(long long minutes) const { return Clock(0, now + minutes % 1440); }
    int minutesUntil(const Clock& other) const { return other.now > now ? other.now - now : now - other.now; }
    string text() const {
        string s = "00:00";
        s[0] += now / 600;
        s[1] += now / 60 % 10;
        s[3] += now % 60 / 10;
        s[4] += now % 10;
        return s;
    }
};

int main() {
    int q;
    cin >> q;
    while (q--) {
        long long h1, m1, h2, m2, d;
        cin >> h1 >> m1 >> h2 >> m2 >> d;
        const Clock first(h1, m1);
        const Clock second(h2, m2);
        const Clock moved = first.later(d);
        cout << first.text() << ' ' << second.text() << ' ' << moved.text() << ' ' << first.minutesUntil(second) << '\n';
    }
    return 0;
}
