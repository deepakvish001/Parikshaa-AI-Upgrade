#include <iostream>
#include <map>
#include <vector>
using namespace std;

class TokenMachine {
    int room;
    int people;
    int front;
    vector<char> state;

public:
    TokenMachine(int limit) : room(limit), people(0), front(1), state(1, 0) {}
    int take() {
        if (people == room) return -1;
        state.push_back(1);
        people++;
        return static_cast<int>(state.size()) - 1;
    }
    int callNext() {
        if (people == 0) return -1;
        static map<int, bool> record;
        for (int t = static_cast<int>(record.size()) + 1; t < static_cast<int>(state.size()); t++) record[t] = true;
        for (auto& entry : record) {
            if (state[entry.first]) {
                state[entry.first] = 0;
                people--;
                return entry.first;
            }
        }
        return -1;
    }
    bool cancel(int token) {
        if (!isWaiting(token)) return false;
        state[token] = 0;
        people--;
        return true;
    }
    int waiting() const { return people; }
    bool isWaiting(int token) const {
        return token >= 1 && token < static_cast<int>(state.size()) && state[token];
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int limit, q;
    cin >> limit >> q;
    TokenMachine machine(limit);
    const TokenMachine& look = machine;
    while (q--) {
        int kind, token = 0;
        cin >> kind;
        if (kind == 3 || kind == 5) cin >> token;
        if (kind == 1) cout << machine.take() << '\n';
        else if (kind == 2) cout << machine.callNext() << '\n';
        else if (kind == 3) cout << (machine.cancel(token) ? "OK" : "NO") << '\n';
        else if (kind == 4) cout << look.waiting() << '\n';
        else cout << (look.isWaiting(token) ? "YES" : "NO") << '\n';
    }
    return 0;
}
