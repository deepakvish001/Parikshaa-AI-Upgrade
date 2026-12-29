#include <bits/stdc++.h>
using namespace std;

struct Guest {
    virtual ~Guest() = default;
    virtual string name() const = 0;
    virtual void tell(const string& news) = 0;
};

struct Table {
    virtual ~Table() = default;
    virtual string sit(Guest& guest) = 0;
    virtual string ready(const string& name) = 0;
    virtual string play(const string& name, int points) = 0;
    virtual string leave(const string& name) = 0;
};

class Player : public Guest {
public:
    Player(const string& name, Table& table) {} // TODO
    string name() const override { return ""; }
    void tell(const string& news) override {}
    vector<string> news() { return {}; }
    string sit() { return ""; }
    string ready() { return ""; }
    string play(int points) { return ""; }
    string leave() { return ""; }
};

// The program keeps every guest alive to the end.
class Lobby : public Table {
public:
    Lobby(int seats, int target) {}
    string sit(Guest& guest) override { return ""; }
    string ready(const string& name) override { return ""; }
    string play(const string& name, int points) override { return ""; }
    string leave(const string& name) override { return ""; }
    vector<string> seated() const { return {}; }
    string turn() const { return ""; }
    int score(const string& name) const { return 0; }
};

// ---- The program around your classes. ----
struct Robot : Guest {
    string id;
    Table& table;
    int points;
    Robot(const string& name, Table& table, int points) : id(name), table(table), points(points) {}
    string name() const override { return id; }
    void tell(const string& news) override {
        if (news != "turn") return;
        cout << id << " plays " << points << "\n";
        table.play(id, points);
    }
};

int main() {
    map<string, shared_ptr<Lobby>> lobbies;
    map<string, shared_ptr<Player>> players;
    map<string, shared_ptr<Robot>> robots;
    int q;
    cin >> q;
    while (q--) {
        string c, name, id, line;
        int x, y;
        cin >> c >> name;
        if (c == "lobby") { cin >> x >> y; lobbies[name] = make_shared<Lobby>(x, y); continue; }
        if (c == "guest") { cin >> id; players[name] = make_shared<Player>(name, *lobbies[id]); continue; }
        if (c == "robot") { cin >> id >> x; robots[name] = make_shared<Robot>(name, *lobbies[id], x); continue; }
        if (c == "table") {
            const Lobby& lobby = *lobbies[name];
            for (const auto& n : lobby.seated()) line += (line.empty() ? "" : " ") + n + ":" + to_string(lobby.score(n));
            string turn = lobby.turn();
            line = (line.empty() ? "-" : line) + " | " + (turn.empty() ? "-" : turn);
        } else if (robots.count(name)) {
            Robot& r = *robots[name];
            line = c == "sit" ? r.table.sit(r) : c == "ready" ? r.table.ready(name) : r.table.leave(name);
        } else {
            Player& p = *players[name];
            if (c == "play") { cin >> x; line = p.play(x); }
            else if (c == "news") {
                for (const auto& n : p.news()) line += (line.empty() ? "" : " ") + n;
                if (line.empty()) line = "-";
            } else line = c == "sit" ? p.sit() : c == "ready" ? p.ready() : p.leave();
        }
        cout << line << "\n";
    }
}
