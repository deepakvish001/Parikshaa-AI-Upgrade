#include <iostream>
#include <string>
#include <vector>
using namespace std;

// Write the class PlayerCard here.
class PlayerCard {
public:
    PlayerCard(string name, int jersey) {}
    PlayerCard(string name, int jersey, int matches, int runs) {}
    void play(int r) {}
    string line() const { return ""; }
};

int main() {
    int n, q;
    cin >> n >> q;
    vector<PlayerCard> cards;
    for (int k = 0; k < n; k++) {
        int kind, jersey;
        string name;
        cin >> kind >> name >> jersey;
        if (kind == 1) {
            cards.push_back(PlayerCard(name, jersey));
        } else {
            int matches, runs;
            cin >> matches >> runs;
            cards.push_back(PlayerCard(name, jersey, matches, runs));
        }
    }
    while (q--) {
        int i, r;
        cin >> i >> r;
        cards[i - 1].play(r);
    }
    for (const PlayerCard& c : cards) cout << c.line() << '\n';
    return 0;
}
