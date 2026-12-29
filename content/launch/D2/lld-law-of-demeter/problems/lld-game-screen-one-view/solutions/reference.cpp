#include <bits/stdc++.h>
using namespace std;

struct GameView {
    virtual ~GameView() = default;
    virtual string place() const = 0;
    virtual int health() const = 0;
    virtual int foes() const = 0;
    virtual vector<string> exits() const = 0;
    virtual vector<string> items() const = 0;
    virtual int carried(const string& item) const = 0;
    virtual int freePockets() const = 0;
};

class Bag {
    int pockets, size;
    map<string, int> counts;

    int pocketsFor(int count) const { return (count + size - 1) / size; }

public:
    Bag(int pockets, int size) : pockets(pockets), size(size) {}
    int count(const string& item) const {
        auto found = counts.find(item);
        return found == counts.end() ? 0 : found->second;
    }
    vector<string> kinds() const {
        vector<string> names;
        for (const auto& entry : counts) names.push_back(entry.first);
        return names;
    }
    int free() const {
        int left = pockets;
        for (const auto& entry : counts) left -= pocketsFor(entry.second);
        return left;
    }
    int add(const string& item, int wanted) {
        int have = count(item);
        int fit = min(wanted, (free() + pocketsFor(have)) * size - have);
        if (fit > 0) counts[item] = have + fit;
        return fit;
    }
    bool removeOne(const string& item) {
        auto found = counts.find(item);
        if (found == counts.end()) return false;
        if (--found->second == 0) counts.erase(found);
        return true;
    }
};

struct Room {
    string name;
    set<string> doors;
    deque<int> foes;
};

class Game : public GameView {
    map<string, Room> rooms;
    Room* here;
    int life = 20;
    Bag bag;

public:
    Game(const string& start, int pockets, int size) : bag(pockets, size) {
        addRoom(start);
        here = &rooms[start];
    }
    Game(const Game&) = delete;
    bool addRoom(const string& name) { return rooms.insert({name, Room{name, {}, {}}}).second; }
    bool link(const string& a, const string& b) {
        if (!rooms.count(a) || !rooms.count(b) || a == b) return false;
        rooms[b].doors.insert(a);
        return rooms[a].doors.insert(b).second;
    }
    bool addFoe(const string& room, int power) {
        if (!rooms.count(room)) return false;
        rooms[room].foes.push_back(power);
        return true;
    }
    bool walk(const string& room) {
        if (life == 0 || !here->doors.count(room)) return false;
        here = &rooms[room];
        return true;
    }
    int pick(const string& item, int count) { return life > 0 ? bag.add(item, count) : 0; }
    bool drop(const string& item) { return bag.removeOne(item); }
    bool fight() {
        if (life == 0 || here->foes.empty()) return false;
        int power = here->foes.front();
        here->foes.pop_front();
        if (!bag.removeOne("shield")) life = max(0, life - power);
        return true;
    }
    string place() const override { return here->name; }
    int health() const override { return life; }
    int foes() const override { return here->foes.size(); }
    vector<string> exits() const override { return {here->doors.begin(), here->doors.end()}; }
    vector<string> items() const override { return bag.kinds(); }
    int carried(const string& item) const override { return bag.count(item); }
    int freePockets() const override { return bag.free(); }
};

class Screen {
    shared_ptr<GameView> view;

public:
    explicit Screen(shared_ptr<GameView> view) : view(move(view)) {}
    string top() const {
        return view->place() + " " + to_string(view->health()) + " hp " + to_string(view->foes()) + " foes";
    }
    string bag() const {
        string text;
        for (const auto& item : view->items()) text += item + " " + to_string(view->carried(item)) + ", ";
        return text + "free " + to_string(view->freePockets());
    }
    string doors() const {
        string text;
        for (const auto& door : view->exits()) text += (text.empty() ? "" : " ") + door;
        return text.empty() ? "-" : text;
    }
    string advice() const {
        if (view->health() == 0) return "over";
        if (view->foes() == 0) return "safe";
        if (view->carried("shield") > 0) return "fight";
        return view->exits().empty() ? "trapped" : "leave";
    }
};

// ---- The program around your classes. ----
struct Recording : public GameView {
    string where, door, thing;
    int life, enemies, left, pieces;
    Recording() { cin >> where >> life >> enemies >> left >> door >> thing >> pieces; }
    string place() const override { return where; }
    int health() const override { return life; }
    int foes() const override { return enemies; }
    vector<string> exits() const override { return {door}; }
    vector<string> items() const override { return {thing}; }
    int carried(const string& item) const override { return item == thing ? pieces : 0; }
    int freePockets() const override { return left; }
};

int main() {
    int q;
    cin >> q;
    vector<shared_ptr<Game>> games;
    vector<Screen> screens;
    size_t now = 0;
    auto show = [](const Screen& s) {
        cout << s.top() << "\n" << s.bag() << "\n" << s.doors() << "\n" << s.advice() << "\n";
    };
    while (q--) {
        string name, a, b;
        int x, y;
        cin >> name;
        if (name == "demo") { show(Screen(make_shared<Recording>())); continue; }
        if (name == "game") {
            cin >> a >> x >> y;
            now = games.size();
            games.push_back(make_shared<Game>(a, x, y));
            screens.push_back(Screen(games[now]));
            continue;
        }
        Game& game = *games[now];
        bool done = false;
        if (name == "turn") { cin >> x; now = x - 1; continue; }
        if (name == "show") { show(screens[now]); continue; }
        if (name == "spoil") { game.exits().clear(); game.items().clear(); continue; }
        if (name == "pick") { cin >> a >> x; cout << game.pick(a, x) << "\n"; continue; }
        if (name == "room") { cin >> a; done = game.addRoom(a); }
        else if (name == "link") { cin >> a >> b; done = game.link(a, b); }
        else if (name == "foe") { cin >> a >> x; done = game.addFoe(a, x); }
        else if (name == "walk") { cin >> a; done = game.walk(a); }
        else if (name == "drop") { cin >> a; done = game.drop(a); }
        else done = game.fight();
        cout << (done ? "yes" : "no") << "\n";
    }
}
