#include <bits/stdc++.h>
using namespace std;

class DishBoard {
    vector<int> have, older, newer, tail, up, down;

    void join(int dish, int c, int after) {
        if (!tail[c]) {
            int higher = up[after];
            up[after] = c;
            down[c] = after;
            up[c] = higher;
            down[higher] = c;
        }
        int last = tail[c];
        older[dish] = last;
        newer[dish] = 0;
        if (last) newer[last] = dish;
        tail[c] = dish;
        have[dish] = c;
    }
    void leave(int dish) {
        int c = have[dish], old = older[dish], nw = newer[dish];
        if (old) newer[old] = nw;
        if (nw) older[nw] = old;
        else tail[c] = old;
        if (!tail[c]) {
            up[down[c]] = up[c];
            down[up[c]] = down[c];
        }
        have[dish] = 0;
    }

public:
    DishBoard() : have(100001), older(100001), newer(100001), tail(60002), up(60002), down(60002) {}
    int order(int dish) {
        int c = have[dish];
        if (c) leave(dish);
        join(dish, c + 1, !c || tail[c] ? c : down[c]);
        return c + 1;  // viz: order
    }
    int cancel(int dish) {
        int c = have[dish];
        if (!c) return 0;
        leave(dish);
        if (c > 1) join(dish, c - 1, tail[c] ? c : down[c]);
        return c - 1;  // viz: cancel
    }
    int drop(int dish) {
        int c = have[dish];
        if (c) leave(dish);
        return c;  // viz: drop
    }
    int hottest() {
        int found = tail[down[0]];
        return found;  // viz: hot
    }
    int coldest() {
        int found = tail[up[0]];
        return found;  // viz: cold
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    DishBoard board;
    while (q--) {
        char op;
        int dish;
        cin >> op;
        if (op == 'H') cout << board.hottest() << '\n';
        else if (op == 'L') cout << board.coldest() << '\n';
        else {
            cin >> dish;
            cout << (op == 'O' ? board.order(dish) : op == 'C' ? board.cancel(dish) : board.drop(dish)) << '\n';
        }
    }
    return 0;
}
