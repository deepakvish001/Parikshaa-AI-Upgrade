#include <bits/stdc++.h>
using namespace std;

// Bug: top x goes to the front, but draw-top reads back() and draw-bottom reads front(). The
// 2 ends are mixed up, so a draw takes the card from the wrong end. In the first sample the
// first draw-top prints 5 (the bottom card) instead of 9.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    deque<int> deck(n);
    for (int& c : deck) cin >> c;
    string out, cmd;
    for (int i = 0; i < q; i++) {
        cin >> cmd;
        int x;
        if (cmd == "top") {
            cin >> x;
            deck.push_front(x);
        } else if (cmd == "bottom") {
            cin >> x;
            deck.push_back(x);
        } else if (deck.empty()) {
            out += "NONE\n";
        } else if (cmd == "draw-top") {
            out += to_string(deck.back()) + '\n';
            deck.pop_back();
        } else {
            out += to_string(deck.front()) + '\n';
            deck.pop_front();
        }
    }
    if (deck.empty()) out += "EMPTY\n";
    else {
        for (size_t k = 0; k < deck.size(); k++) out += (k ? " " : "") + to_string(deck[k]);
        out += '\n';
    }
    cout << out;
    return 0;
}
