#include <bits/stdc++.h>
using namespace std;

class AttendanceSheet {

public:
    int punch(int id, int minute) {
        return -1;
    }
    int when(int id) {
        return -1;
    }
    int present() {
        return 0;
    }
    void newDay() {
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
