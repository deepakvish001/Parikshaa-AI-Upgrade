#include <iostream>
#include <string>
using namespace std;

// Write the class Clock here.
class Clock {
public:
    Clock(long long hours, long long minutes) {}
    Clock later(long long minutes) const { return *this; }
    int minutesUntil(const Clock& other) const { return 0; }
    string text() const { return ""; }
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
