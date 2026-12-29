#include <bits/stdc++.h>
using namespace std;

struct Memo {
    virtual ~Memo() = default;
};

struct Game {
    virtual ~Game() = default;
    virtual shared_ptr<Memo> save() = 0;
    virtual void load(const shared_ptr<Memo>& memo) = 0;
};

class Hero : public Game {
public:
    void earn(int amount) {} // TODO
    void pick(const string& item) {}
    bool drop(const string& item) { return false; }
    int coins() const { return 0; }
    vector<string> bag() const { return {}; }
    shared_ptr<Memo> save() override { return nullptr; }
    void load(const shared_ptr<Memo>& memo) override {}
};

class SaveShelf {
public:
    explicit SaveShelf(int limit) {}
    string save(const string& slot, Game& game) { return ""; }
    bool load(const string& slot, Game& game) { return false; }
    bool lock(const string& slot) { return false; }
    bool unlock(const string& slot) { return false; }
    vector<string> slots() const { return {}; }
};

// ---- The program around your classes. ----
struct Race : Game {
    struct Laps : Memo {
        int laps;
        explicit Laps(int laps) : laps(laps) {}
    };

    int laps = 0, asked = 0;
    shared_ptr<Memo> save() override { asked++; return make_shared<Laps>(laps); }
    void load(const shared_ptr<Memo>& memo) override { laps = static_cast<const Laps&>(*memo).laps; }
};

string yes(bool b) { return b ? "yes" : "no"; }

string joined(const vector<string>& words) {
    string text;
    for (const auto& w : words) text += (text.empty() ? "" : " ") + w;
    return text.empty() ? "-" : text;
}

int main() {
    int q, limit;
    cin >> q >> limit;
    auto hero = make_unique<Hero>();
    Race race;
    SaveShelf heroShelf(limit), raceShelf(limit);
    bool racing = false;
    while (q--) {
        SaveShelf& shelf = racing ? raceShelf : heroShelf;
        Game& game = racing ? static_cast<Game&>(race) : *hero;
        string name, a;
        cin >> name;
        if (name == "lap") race.laps++;
        else if (name == "fresh") hero = make_unique<Hero>();
        else if (name == "hero") cout << hero->coins() << " " << joined(hero->bag()) << "\n";
        else if (name == "race") cout << race.laps << " " << race.asked << "\n";
        else if (name == "slots") cout << joined(shelf.slots()) << "\n";
        else {
            cin >> a;
            if (name == "earn") hero->earn(stoi(a));
            else if (name == "pick") hero->pick(a);
            else if (name == "drop") cout << yes(hero->drop(a)) << "\n";
            else if (name == "use") racing = a == "race";
            else if (name == "save") cout << shelf.save(a, game) << "\n";
            else if (name == "load") cout << yes(shelf.load(a, game)) << "\n";
            else if (name == "lock") cout << yes(shelf.lock(a)) << "\n";
            else cout << yes(shelf.unlock(a)) << "\n";
        }
    }
}
