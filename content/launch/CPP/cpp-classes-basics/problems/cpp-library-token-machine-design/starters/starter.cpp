#include <iostream>
#include <map>
#include <vector>
using namespace std;

// Write the class TokenMachine here.
class TokenMachine {
public:
    TokenMachine(int limit) {}
    int take() { return -1; }
    int callNext() { return -1; }
    bool cancel(int token) { return false; }
    int waiting() const { return 0; }
    bool isWaiting(int token) const { return false; }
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
