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
    struct HeroMemo : Memo {
        const int coins;
        const vector<string> bag;
        HeroMemo(int coins, vector<string> bag) : coins(coins), bag(move(bag)) {}
    };
    int money = 0;
    vector<string> items;

public:
    void earn(int amount) { money += amount; }
    void pick(const string& item) { items.push_back(item); }
    bool drop(const string& item) {
        auto it = std::find(items.begin(), items.end(), item);
        if (it == items.end()) return false;
        items.erase(it);
        return true;
    }
    int coins() const { return money; }
    vector<string> bag() const { return items; }
    shared_ptr<Memo> save() override { return make_shared<HeroMemo>(money, items); }
    void load(const shared_ptr<Memo>& memo) override {
        const auto& saved = static_cast<const HeroMemo&>(*memo);
        money = saved.coins;
        items = saved.bag;
    }
};

class SaveShelf {
    struct Slot {
        string name;
        shared_ptr<Memo> memo;
        bool locked;
    };
    size_t limit;
    vector<Slot> filled;  // oldest first

    vector<Slot>::iterator at(const string& name) {
        return find_if(filled.begin(), filled.end(), [&](const Slot& s) { return s.name == name; });
    }
    bool setLock(const string& name, bool on) {
        auto it = at(name);
        if (it == filled.end()) return false;
        it->locked = on;
        return true;
    }

public:
    explicit SaveShelf(int limit) : limit(limit) {}
    string save(const string& slot, Game& game) {
        auto old = at(slot);
        bool known = old != filled.end();
        if (known && old->locked) return "locked";
        if (!known && filled.size() == limit) {
            old = find_if(filled.begin(), filled.end(), [](const Slot& s) { return !s.locked; });
            if (old == filled.end()) return "full";
        }
        if (old != filled.end()) filled.erase(old);
        filled.push_back({slot, game.save(), false});
        return known ? "replaced" : "saved";
    }
    bool load(const string& slot, Game& game) {
        auto it = at(slot);
        if (it == filled.end()) return false;
        game.load(it->memo);
        return true;
    }
    bool lock(const string& slot) { return setLock(slot, true); }
    bool unlock(const string& slot) { return setLock(slot, false); }
    vector<string> slots() const {
        vector<string> names;
        for (const auto& s : filled) names.push_back(s.name);
        return names;
    }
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
