#include <bits/stdc++.h>
using namespace std;

class FlagGround {
    int n;
    vector<char> flags;
    vector<int> cnt[3];
    int full[3] = {0, 0, 0};

    void change(int row, int col, int team, int delta) {
        int lines[4] = {row - 1, n + col - 1, row == col ? 2 * n : -1, row + col == n + 1 ? 2 * n + 1 : -1};
        for (int line : lines) {
            if (line < 0) continue;
            int old = cnt[team][line];
            full[team] += (old + delta == n) - (old == n);
            cnt[team][line] = old + delta;
        }
    }

public:
    FlagGround(int n) : n(n), flags((size_t)n * n, 0) {
        cnt[1].assign(2 * n + 2, 0);
        cnt[2].assign(2 * n + 2, 0);
    }
    int place(int row, int col, int team) {
        char& spot = flags[(size_t)(row - 1) * n + col - 1];
        int old = spot;
        if (old != team) {
            if (old) change(row, col, old, -1);
            spot = team;
            change(row, col, team, 1);
        }
        return full[team];  // viz: place
    }
    int lift(int row, int col) {
        char& spot = flags[(size_t)(row - 1) * n + col - 1];
        int old = spot, broken = 0;
        if (old) {
            int before = full[old];
            spot = 0;
            change(row, col, old, -1);
            broken = before - full[old];
        }
        return broken;  // viz: lift
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    FlagGround ground(n);
    while (q--) {
        char op;
        int row, col, team;
        cin >> op >> row >> col;
        if (op == 'P') {
            cin >> team;
            cout << ground.place(row, col, team) << '\n';
        } else {
            cout << ground.lift(row, col) << '\n';
        }
    }
    return 0;
}
