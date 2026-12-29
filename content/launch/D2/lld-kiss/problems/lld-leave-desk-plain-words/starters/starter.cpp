#include <bits/stdc++.h>
using namespace std;

class LeaveDesk {
    int b;

public:
    explicit LeaveDesk(int balance) : b(balance) {}

    string ask(const string& kind, int days, int notice) {
        int k = string("cse").find(kind[0]) << 2;
        int m = (days > b) | (notice < (0x702 >> k & 15)) << 1 | (days > 3) << 2;
        b -= days & -!m;
        const char* words[] = {"approved", "manager"};
        return m & 3 ? "no" : words[m >> 2];
    }

    string settle(bool agreed) {
        return "none"; // TODO
    }

    int left() const { return 0; }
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
