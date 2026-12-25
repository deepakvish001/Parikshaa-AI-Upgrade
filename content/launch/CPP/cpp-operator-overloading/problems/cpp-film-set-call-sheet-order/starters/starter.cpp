#include <algorithm>
#include <iostream>
#include <set>
#include <string>
#include <tuple>
#include <vector>
using namespace std;

struct Shot {
    int day, month, year, crew;
    string title;
};

// Write operator< for Shot and the class CallSheet here.
bool operator<(const Shot& a, const Shot& b) { return false; }
class CallSheet {
public:
    bool add(const Shot& s) { return false; }
    bool cancel(const Shot& s) { return false; }
    int size() const { return 0; }
    const Shot* first() const { return nullptr; }
    vector<Shot> all() const { return {}; }
};

void print(const Shot& s) {
    cout << s.day << ' ' << s.month << ' ' << s.year << ' ' << s.crew << ' ' << s.title << '\n';
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    CallSheet sheet;
    while (q--) {
        string cmd;
        cin >> cmd;
        if (cmd == "first") {
            const Shot* s = sheet.first();
            if (s) print(*s);
            else cout << "none\n";
            continue;
        }
        Shot s;
        cin >> s.day >> s.month >> s.year >> s.crew >> s.title;
        bool ok = cmd == "add" ? sheet.add(s) : sheet.cancel(s);
        cout << (ok ? "yes" : "no") << '\n';
    }
    cout << sheet.size() << '\n';
    for (const Shot& s : sheet.all()) print(s);
    return 0;
}
