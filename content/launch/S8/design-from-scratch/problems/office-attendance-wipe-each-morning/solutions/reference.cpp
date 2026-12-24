#include <bits/stdc++.h>
using namespace std;

class AttendanceSheet {
    int day = 1, here = 0;
    unordered_map<int, pair<int, int>> rows;  // id -> {day, minute}

public:
    int punch(int id, int minute) {
        auto& row = rows[id];
        if (row.first != day) {
            row = {day, minute};
            here++;
        }
        return row.second;  // viz: punch
    }
    int when(int id) {
        auto it = rows.find(id);
        int found = it != rows.end() && it->second.first == day ? it->second.second : -1;
        return found;  // viz: ask
    }
    int present() {
        return here;
    }
    void newDay() {
        day++;
        here = 0;  // viz: wipe
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    AttendanceSheet sheet;
    while (q--) {
        string op;
        int id, minute;
        cin >> op;
        if (op == "punch") {
            cin >> id >> minute;
            cout << sheet.punch(id, minute) << '\n';
        } else if (op == "when") {
            cin >> id;
            cout << sheet.when(id) << '\n';
        } else if (op == "present") {
            cout << sheet.present() << '\n';
        } else {
            sheet.newDay();
        }
    }
    return 0;
}
