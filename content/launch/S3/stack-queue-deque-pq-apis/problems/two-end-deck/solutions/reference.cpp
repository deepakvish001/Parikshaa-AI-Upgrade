#include <bits/stdc++.h>
using namespace std;

// std::deque adds and removes at both ends in O(1). We call its front the top of the deck and
// its back the bottom. pop_front / pop_back return void, so read front() / back() first, and
// only when the deck is not empty.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    deque<int> deck(n);
    for (int& c : deck) cin >> c;
    size_t size = deck.size();                                                 // viz: start
    string out, cmd;
    for (int i = 0; i < q; i++) {
        cin >> cmd;
        if (cmd == "top") {
            int x;
            cin >> x;
            deck.push_front(x);                                                // viz: top
        } else if (cmd == "bottom") {
            int x;
            cin >> x;
            deck.push_back(x);                                                 // viz: bottom
        } else if (deck.empty()) {
            out += "NONE\n";                                                   // viz: none
        } else if (cmd == "draw-top") {
            out += to_string(deck.front()) + '\n';                             // viz: draw-top
            deck.pop_front();
        } else {
            out += to_string(deck.back()) + '\n';                              // viz: draw-bottom
            deck.pop_back();
        }
    }
    if (deck.empty()) {
        out += "EMPTY\n";
    } else {
        for (size_t k = 0; k < deck.size(); k++) {
            if (k) out += ' ';
            out += to_string(deck[k]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
