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

bool operator<(const Shot& a, const Shot& b) {
    return tie(a.year, a.month, a.day, b.crew, a.title) < tie(b.year, b.month, b.day, a.crew, b.title);
}

class CallSheet {
    vector<Shot> shots;

public:
    bool add(const Shot& s) {
        for (const Shot& t : shots)
            if (!(t < s) && !(s < t)) return false;
        shots.push_back(s);
        sort(shots.begin(), shots.end());
        return true;
    }
    bool cancel(const Shot& s) {
        for (size_t i = 0; i < shots.size(); i++)
            if (!(shots[i] < s) && !(s < shots[i])) {
                shots.erase(shots.begin() + i);
                return true;
            }
        return false;
    }
    int size() const {
        return static_cast<int>(shots.size());
    }
    const Shot* first() const {
        return shots.empty() ? nullptr : &*shots.begin();
    }
    vector<Shot> all() const {
        return vector<Shot>(shots.begin(), shots.end());
    }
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
