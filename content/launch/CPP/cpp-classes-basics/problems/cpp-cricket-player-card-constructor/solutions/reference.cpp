#include <iostream>
#include <string>
#include <vector>
using namespace std;

class PlayerCard {
    string name_;
    int jersey_;
    int matches_;
    int runs_;

public:
    PlayerCard(string name, int jersey, int matches, int runs)
        : name_(name),
          jersey_(jersey >= 1 && jersey <= 99 ? jersey : 0),
          matches_(matches),
          runs_(matches == 0 ? 0 : runs) {}
    PlayerCard(string name, int jersey) : PlayerCard(name, jersey, 0, 0) {}
    void play(int r) {
        matches_++;
        runs_ += r;
    }
    string line() const {
        return name_ + " " + to_string(jersey_) + " " + to_string(matches_) + " " + to_string(runs_);
    }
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
