#include <iostream>
#include <memory>
#include <string>
#include <type_traits>
#include <vector>
using namespace std;

int cards = 0;

// Write the classes Player, Bowler and AllRounder here.
class Player {
public:
    Player(int id) {}
    virtual ~Player() {}
    void play(int runs, int wickets) {}
    virtual string role() const { return ""; }
    long long score() const { return 0; }
};
class Bowler : public Player {
public:
    Bowler(int id) : Player(id) {}
};
class AllRounder : public Bowler {
public:
    AllRounder(int id) : Bowler(id) {}
};

int main() {
    static_assert(has_virtual_destructor<Player>::value, "Player needs a virtual destructor");
    int q;
    cin >> q;
    vector<unique_ptr<Player>> squad;
    while (q--) {
        int kind;
        cin >> kind;
        if (kind == 1) {
            int type, id;
            cin >> type >> id;
            if (type == 1) squad.push_back(make_unique<Player>(id));
            else if (type == 2) squad.push_back(make_unique<Bowler>(id));
            else squad.push_back(make_unique<AllRounder>(id));
            cout << "cards " << cards << '\n';
            continue;
        }
        int k, runs = 0, wickets = 0;
        cin >> k;
        if (kind == 2) cin >> runs >> wickets;
        if (k < 1 || k > (int)squad.size()) {
            cout << "no card\n";
            continue;
        }
        if (kind == 2) {
            squad[k - 1]->play(runs, wickets);
        } else if (kind == 3) {
            squad.erase(squad.begin() + (k - 1));
            cout << "cards " << cards << '\n';
        } else {
            cout << squad[k - 1]->role() << ' ' << squad[k - 1]->score() << '\n';
        }
    }
    while (!squad.empty()) squad.pop_back();
    cout << "cards " << cards << '\n';
}
