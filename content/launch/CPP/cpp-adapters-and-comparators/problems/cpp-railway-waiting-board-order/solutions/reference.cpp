#include <iostream>
#include <iterator>
#include <map>
#include <set>
using namespace std;

struct Passenger {
    int pnr, age, stamp;
};

struct Ahead {
    bool operator()(const Passenger& a, const Passenger& b) const {
        bool sa = a.age >= 60, sb = b.age >= 60;
        if (sa != sb) return sa;
        if (sa && a.age != b.age) return a.age > b.age;
        if (a.stamp != b.stamp) return a.stamp < b.stamp;
        return a.pnr < b.pnr;
    }
};

int main() {
    int q;
    cin >> q;
    set<Passenger, Ahead> board;
    map<int, Passenger> byPnr;
    while (q--) {
        char op;
        cin >> op;
        if (op == 'F') {
            cout << (board.empty() ? -1 : board.begin()->pnr) << '\n';
            continue;
        }
        Passenger p{0, 0, 0};
        cin >> p.pnr;
        auto it = byPnr.find(p.pnr);
        if (op == 'B') {
            cin >> p.age >> p.stamp;
            if (it == byPnr.end() && board.insert(p).second) {
                byPnr[p.pnr] = p;
                cout << "yes\n";
            } else {
                cout << "no\n";
            }
        } else if (it == byPnr.end()) {
            cout << (op == 'C' ? "no" : "-1") << '\n';
        } else if (op == 'C') {
            board.erase(it->second);
            byPnr.erase(it);
            cout << "yes\n";
        } else {
            cout << distance(board.begin(), board.find(it->second)) + 1 << '\n';
        }
    }
    return 0;
}
