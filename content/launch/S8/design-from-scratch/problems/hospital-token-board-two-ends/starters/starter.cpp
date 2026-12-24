#include <bits/stdc++.h>
using namespace std;

class TokenBoard {

public:
    TokenBoard(int room) {
        (void)room;
    }
    int pushLeft(int x) {
        return -1;
    }
    int pushRight(int x) {
        return -1;
    }
    int popLeft() {
        return -1;
    }
    int popRight() {
        return -1;
    }
    long long total() {
        return 0;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q, k;
    cin >> q >> k;
    TokenBoard board(k);
    while (q--) {
        string op;
        int x;
        cin >> op;
        if (op == "pushleft") {
            cin >> x;
            cout << board.pushLeft(x) << '\n';
        } else if (op == "pushright") {
            cin >> x;
            cout << board.pushRight(x) << '\n';
        } else if (op == "popleft") {
            cout << board.popLeft() << '\n';
        } else if (op == "popright") {
            cout << board.popRight() << '\n';
        } else {
            cout << board.total() << '\n';
        }
    }
    return 0;
}
