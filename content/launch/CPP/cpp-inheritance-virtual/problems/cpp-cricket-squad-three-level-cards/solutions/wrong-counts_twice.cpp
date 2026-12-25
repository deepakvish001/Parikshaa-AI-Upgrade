#include <iostream>
#include <memory>
#include <string>
#include <type_traits>
#include <vector>
using namespace std;

int cards = 0;

class Player {
    long long total = 0;

protected:
    int id;
    virtual int points(int runs, int wickets) const { return runs; }
    virtual void cheer() const { cout << id << " fifty\n"; }

public:
    Player(int id) : id(id) { cards++; }
    virtual ~Player() {
        cards--;
        cout << "Player leaves " << id << ' ' << total << '\n';
    }
    void play(int runs, int wickets) {
        int got = points(runs, wickets);
        total += got;
        cout << "points " << got << '\n';
        if (got >= 50) cheer();
    }
    virtual string role() const { return "bat"; }
    long long score() const { return total; }
};

class Bowler : public Player {
protected:
    int points(int runs, int wickets) const override { return Player::points(runs, wickets) + 25 * wickets; }

public:
    Bowler(int id) : Player(id) {}
    ~Bowler() override { cards--; cout << "Bowler leaves " << id << '\n'; }
    string role() const override { return "bowl"; }
};

class AllRounder : public Bowler {
protected:
    int points(int runs, int wickets) const override {
        int got = Bowler::points(runs, wickets);
        if (runs >= 30 && wickets >= 2) got += 15;
        return got;
    }
    void cheer() const override {
        Bowler::cheer();
        cout << id << " both ways\n";
    }

public:
    AllRounder(int id) : Bowler(id) {}
    ~AllRounder() override { cout << "AllRounder leaves " << id << '\n'; }
    string role() const override { return "all+" + Bowler::role(); }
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
