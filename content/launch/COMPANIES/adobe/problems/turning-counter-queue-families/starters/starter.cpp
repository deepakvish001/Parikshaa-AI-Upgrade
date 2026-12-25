#include <bits/stdc++.h>
using namespace std;

class TicketLine {
    // your own fields

public:
    long long join(const string& name, long long k) {
        return 0;
    }
    string serve(long long k) {
        return "";
    }
    long long quit(long long k) {
        return 0;
    }
    string turn() {
        return "";
    }
    string front() {
        return "";
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    TicketLine line;
    while (q--) {
        string cmd, name;
        long long k;
        cin >> cmd;
        if (cmd == "JOIN") {
            cin >> name >> k;
            cout << line.join(name, k) << '\n';
        } else if (cmd == "SERVE") {
            cin >> k;
            string last = line.serve(k);
            cout << (last.empty() ? "NOT ENOUGH" : last) << '\n';
        } else if (cmd == "QUIT") {
            cin >> k;
            long long left = line.quit(k);
            if (left < 0) cout << "NOT ENOUGH\n";
            else cout << left << '\n';
        } else if (cmd == "TURN") {
            cout << line.turn() << '\n';
        } else {
            cout << line.front() << '\n';
        }
    }
    return 0;
}
