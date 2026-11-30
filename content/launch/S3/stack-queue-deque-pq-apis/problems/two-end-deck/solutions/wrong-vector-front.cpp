#include <bits/stdc++.h>
using namespace std;

// Bug (speed): the answers are right, but the deck is a vector with the top at index 0.
// insert(begin(), x) and erase(begin()) move every card 1 place. With 2 * 10^5 cards and 10^5
// top commands that is about 2.5 * 10^10 moves. std::deque does each in O(1).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> deck(n);
    for (int& c : deck) cin >> c;
    string out, cmd;
    for (int i = 0; i < q; i++) {
        cin >> cmd;
        int x;
        if (cmd == "top") {
            cin >> x;
            deck.insert(deck.begin(), x);
        } else if (cmd == "bottom") {
            cin >> x;
            deck.push_back(x);
        } else if (deck.empty()) {
            out += "NONE\n";
        } else if (cmd == "draw-top") {
            out += to_string(deck.front()) + '\n';
            deck.erase(deck.begin());
        } else {
            out += to_string(deck.back()) + '\n';
            deck.pop_back();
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
