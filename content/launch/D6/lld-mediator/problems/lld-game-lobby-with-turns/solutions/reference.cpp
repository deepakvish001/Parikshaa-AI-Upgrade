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
    string name_;
    Table& table;
    vector<string> fresh;

public:
    Player(const string& name, Table& table) : name_(name), table(table) {}
    string name() const override { return name_; }
    void tell(const string& news) override { fresh.push_back(news); }
    vector<string> news() {
        vector<string> out;
        swap(out, fresh);
        return out;
    }
    string sit() { return table.sit(*this); }
    string ready() { return table.ready(name_); }
    string play(int points) { return table.play(name_, points); }
    string leave() { return table.leave(name_); }
};

// The program keeps every guest alive to the end.
class Lobby : public Table {
    size_t seats;
    int target;
    vector<Guest*> guests;
    set<string> readyNames;
    map<string, int> scores;
    string turn_;

    int place(const string& name) const {
        for (int i = 0; i < (int)guests.size(); i++)
            if (guests[i]->name() == name) return i;
        return -1;
    }
    void tellAll(const string& news) {
        for (Guest* g : guests) g->tell(news);
    }
    void giveTurn(Guest* guest) {
        turn_ = guest->name();
        guest->tell("turn");
    }
    bool startIfAllReady() {
        if (guests.size() < 2 || readyNames.size() < guests.size()) return false;
        tellAll("start");
        giveTurn(guests[0]);
        return true;
    }
    void end(const string& winner) {
        turn_ = "";
        readyNames.clear();
        scores.clear();
        tellAll("won:" + winner);
    }

public:
    Lobby(int seats, int target) : seats(seats), target(target) {}
    string sit(Guest& guest) override {
        if (place(guest.name()) >= 0) return "again";
        if (!turn_.empty()) return "playing";
        if (guests.size() == seats) return "full";
        tellAll("joined:" + guest.name());
        guests.push_back(&guest);
        return "sat";
    }
    string ready(const string& name) override {
        if (place(name) < 0) return "unknown";
        if (!turn_.empty()) return "playing";
        if (!readyNames.insert(name).second) return "again";
        return startIfAllReady() ? "started" : "ready";
    }
    string play(const string& name, int points) override {
        int at = place(name);
        if (at < 0) return "unknown";
        if (turn_.empty()) return "not-playing";
        if (turn_ != name) return "not-your-turn";
        if ((scores[name] += points) >= target) {
            end(name);
            return "won";
        }
        giveTurn(guests[(at + 1) % guests.size()]);
        return "played";
    }
    string leave(const string& name) override {
        int at = place(name);
        if (at < 0) return "unknown";
        guests.erase(guests.begin() + at);
        readyNames.erase(name);
        scores.erase(name);
        tellAll("left:" + name);
        if (turn_.empty()) startIfAllReady();
        else if (guests.size() == 1) end(guests[0]->name());
        else if (turn_ == name) giveTurn(guests[at % guests.size()]);
        return "left";
    }
    vector<string> seated() const {
        vector<string> names;
        for (const Guest* g : guests) names.push_back(g->name());
        return names;
    }
    string turn() const { return turn_; }
    int score(const string& name) const {
        auto it = scores.find(name);
        return it == scores.end() ? 0 : it->second;
    }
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
