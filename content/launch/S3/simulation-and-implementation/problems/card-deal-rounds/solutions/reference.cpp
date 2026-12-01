#include <bits/stdc++.h>
using namespace std;

// Give every card to the player whose turn it is; then move the turn 1 seat, or 2 seats
// after a joker. Every card is dealt, including the last round that is not full.
const int JOKER = 0;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, p;
    cin >> n >> p;
    vector<vector<int>> hands(p);
    auto nextSeat = [&](int turn, int steps) { return (turn + steps) % p; };
    int turn = 0;
    for (int i = 0; i < n; i++) {
        int c;
        cin >> c;
        hands[turn].push_back(c);                                              // viz: give
        if (c == JOKER) {
            turn = nextSeat(turn, 2);                                          // viz: skip
        } else {
            turn = nextSeat(turn, 1);
        }
    }
    string out;
    for (auto &hand : hands) {
        out += to_string(hand.size());
        for (int c : hand) {
            out += ' ';
            out += to_string(c);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
