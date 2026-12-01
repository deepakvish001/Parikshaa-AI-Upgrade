#include <bits/stdc++.h>
using namespace std;

// WRONG: applies the skip 1 card too early. When the card is a joker it first moves the
// turn on and then deals, so the joker itself lands 1 seat late.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, p;
    cin >> n >> p;
    vector<vector<int>> hands(p);
    int turn = 0;
    for (int i = 0; i < n; i++) {
        int c;
        cin >> c;
        if (c == 0) turn = (turn + 1) % p;
        hands[turn].push_back(c);
        turn = (turn + 1) % p;
    }
    string out;
    for (auto &hand : hands) {
        out += to_string(hand.size());
        for (int c : hand) out += " " + to_string(c);
        out += '\n';
    }
    cout << out;
    return 0;
}
