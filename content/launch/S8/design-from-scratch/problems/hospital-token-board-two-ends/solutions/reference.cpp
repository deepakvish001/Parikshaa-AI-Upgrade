#include <bits/stdc++.h>
using namespace std;

class TokenBoard {
    int k, head = 0, held = 0;
    long long sum = 0;
    vector<int> ring;

public:
    TokenBoard(int room) {
        k = room;
        ring.assign(room, 0);
    }
    int pushLeft(int x) {
        int out = -1;
        if (held == k) out = popRight();
        head = (head + k - 1) % k;
        ring[head] = x;
        held++;
        sum += x;  // viz: left
        return out;
    }
    int pushRight(int x) {
        int out = -1;
        if (held == k) out = popLeft();
        int place = (head + held) % k;
        ring[place] = x;
        held++;
        sum += x;  // viz: right
        return out;
    }
    int popLeft() {
        if (held == 0) return -1;
        int x = ring[head];
        head = (head + 1) % k;
        held--;
        sum -= x;  // viz: takeleft
        return x;
    }
    int popRight() {
        if (held == 0) return -1;
        int x = ring[(head + held - 1) % k];
        held--;
        sum -= x;  // viz: takeright
        return x;
    }
    long long total() {
        return sum;  // viz: ask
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
