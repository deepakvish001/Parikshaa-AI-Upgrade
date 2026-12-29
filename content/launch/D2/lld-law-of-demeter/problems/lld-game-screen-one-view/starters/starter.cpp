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

struct Room {
    string name;
    set<string> doors;
    vector<int> foes;
};

struct Player {
    string room;
    int health = 20;
    multiset<string> bag;
};

class Game : public GameView {
public:
    map<string, Room> rooms;
    Player player;
    Game(const string& start, int pockets, int size) {
        rooms[start].name = start;
        player.room = start;
    }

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
        if (player.health == 0 || !rooms[player.room].doors.count(room)) return false;
        player.room = room;
        return true;
    }

    int pick(const string& item, int count) {
        for (int i = 0; i < count; i++) player.bag.insert(item);
        return count;
    }

    bool drop(const string& item) {
        auto found = player.bag.find(item);
        if (found == player.bag.end()) return false;
        player.bag.erase(found);
        return true;
    }

    bool fight() {
        auto& foes = rooms[player.room].foes;
        if (player.health == 0 || foes.empty()) return false;
        int power = foes[0];
        foes.erase(foes.begin());
        if (!drop("shield")) player.health = max(0, player.health - power);
        return true;
    }

    // TODO
    string place() const override { return ""; }
    int health() const override { return 0; }
    int foes() const override { return 0; }
    vector<string> exits() const override { return {}; }
    vector<string> items() const override { return {}; }
    int carried(const string& item) const override { return 0; }
    int freePockets() const override { return 0; }
};

class Screen {
    shared_ptr<GameView> view;

public:
    explicit Screen(shared_ptr<GameView> view) : view(move(view)) {}
    string top() const {
        auto game = dynamic_pointer_cast<Game>(view);
        if (!game) return "?";
        return game->player.room + " " + to_string(game->player.health) + " hp " +
               to_string(game->rooms[game->player.room].foes.size()) + " foes";
    }

    string bag() const {
        auto game = dynamic_pointer_cast<Game>(view);
        if (!game) return "?";
        string text;
        auto& pieces = game->player.bag;
        for (auto it = pieces.begin(); it != pieces.end(); it = pieces.upper_bound(*it)) {
            text += *it + " " + to_string(pieces.count(*it)) + ", ";
        }
        return text + "free 0";
    }

    string doors() const {
        auto game = dynamic_pointer_cast<Game>(view);
        if (!game) return "?";
        string text;
        for (auto& door : game->rooms[game->player.room].doors) text += (text.empty() ? "" : " ") + door;
        return text.empty() ? "-" : text;
    }

    string advice() const {
        auto game = dynamic_pointer_cast<Game>(view);
        if (!game) return "?";
        auto& room = game->rooms[game->player.room];
        if (game->player.health == 0) return "over";
        if (room.foes.empty()) return "safe";
        if (game->player.bag.count("shield")) return "fight";
        return room.doors.empty() ? "trapped" : "leave";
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
