#include <bits/stdc++.h>
using namespace std;

class WorkoutCards {
    int n, left;
    long long state;
    unordered_map<int, int> moved;

    int at(int p) {
        auto it = moved.find(p);
        return it == moved.end() ? p + 1 : it->second;
    }

public:
    WorkoutCards(int n, int seed) : n(n), left(n), state(seed) {}
    int draw() {
        state = state * 48271 % 2147483647;
        int p = state % left;
        int card = at(p);
        moved[p] = at(left - 1);
        left--;
        if (left == 0) restart();
        return card;  // viz: draw
    }
    void restart() {
        left = n;
        moved.clear();  // viz: restart
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, seed, q;
    cin >> n >> seed >> q;
    WorkoutCards cards(n, seed);
    while (q--) {
        char op;
        cin >> op;
        if (op == 'D') cout << cards.draw() << '\n';
        else cards.restart();
    }
    return 0;
}
