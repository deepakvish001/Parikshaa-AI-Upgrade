#include <bits/stdc++.h>
using namespace std;

class LeaveDesk {
    static constexpr int LONGEST_WITHOUT_MANAGER = 3;
    int daysLeft;
    queue<int> waiting;

    static int noticeFor(const string& kind) {
        static const map<string, int> days{{"casual", 2}, {"sick", 0}, {"earned", 7}, {"study", 20}};
        return days.at(kind);
    }

public:
    explicit LeaveDesk(int balance) : daysLeft(balance) {}

    string ask(const string& kind, int days, int notice) {
        if (days > daysLeft) return "balance";
        if (notice < noticeFor(kind)) return "notice";
        if (days > LONGEST_WITHOUT_MANAGER) {
            waiting.push(days);
            return "manager";
        }
        daysLeft -= days;
        return "approved";
    }

    string settle(bool agreed) {
        if (waiting.empty()) return "none";
        int days = waiting.front();
        waiting.pop();
        if (!agreed) return "refused";
        if (days > daysLeft) return "balance";
        daysLeft -= days;
        return "approved";
    }

    int left() const { return daysLeft; }
};

// ---- The program around your classes. ----
int main() {
    int q;
    cin >> q;
    map<string, unique_ptr<LeaveDesk>> desks;
    while (q--) {
        string command, name, word;
        int a, b;
        cin >> command >> name;
        if (command == "person") {
            cin >> a;
            desks[name] = make_unique<LeaveDesk>(a);
        } else if (command == "ask") {
            cin >> word >> a >> b;
            cout << desks[name]->ask(word, a, b) << "\n";
        } else if (command == "settle") {
            cin >> word;
            cout << desks[name]->settle(word == "yes") << "\n";
        } else {
            cout << desks[name]->left() << "\n";
        }
    }
}
