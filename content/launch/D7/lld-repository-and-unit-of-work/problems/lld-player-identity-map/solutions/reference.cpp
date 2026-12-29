#include <bits/stdc++.h>
using namespace std;

struct Row {
    string id, team;
    int points;
};

struct Player {
    string id, team;
    int points;
    Player(string id, string team, int points) : id(move(id)), team(move(team)), points(points) {}
};

struct PlayerTable {
    virtual ~PlayerTable() = default;
    virtual optional<Row> rowById(const string& id) = 0;
    virtual vector<Row> rowsOfTeam(const string& team) = 0;
};

class PlayerRepository {
    PlayerTable& table;
    unordered_map<string, shared_ptr<Player>> loaded;

    shared_ptr<Player> playerOf(const Row& row) {
        auto& player = loaded[row.id];
        if (!player) player = make_shared<Player>(row.id, row.team, row.points);
        return player;
    }

public:
    explicit PlayerRepository(PlayerTable& table) : table(table) {}
    shared_ptr<Player> byId(const string& id) {
        auto it = loaded.find(id);
        if (it != loaded.end()) return it->second;
        auto row = table.rowById(id);
        return row ? playerOf(*row) : nullptr;
    }
    vector<shared_ptr<Player>> ofTeam(const string& team) {
        vector<shared_ptr<Player>> players;
        for (const auto& row : table.rowsOfTeam(team)) players.push_back(playerOf(row));
        return players;
    }
    void forget() { loaded.clear(); }
};

// ---- The program around your classes. ----
class ClubTable : public PlayerTable {
    map<string, Row> rows;

public:
    int reads = 0;
    void put(const string& id, const string& team, int points) {
        auto it = rows.find(id);
        if (it == rows.end()) rows[id] = Row{id, team, points};
        else it->second.points = points;
    }
    optional<Row> rowById(const string& id) override {
        reads++;
        auto it = rows.find(id);
        return it == rows.end() ? nullopt : optional<Row>(it->second);
    }
    vector<Row> rowsOfTeam(const string& team) override {
        vector<Row> found;
        for (const auto& entry : rows)
            if (entry.second.team == team) found.push_back(entry.second);
        return found;
    }
};

int main() {
    int q, n;
    cin >> q;
    ClubTable table;
    PlayerRepository one(table), two(table);
    PlayerRepository* repo = &one;
    while (q--) {
        string name, id, team;
        cin >> name;
        if (name == "put") {
            cin >> id >> team >> n;
            table.put(id, team, n);
        } else if (name == "use") {
            cin >> n;
            repo = n == 1 ? &one : &two;
        } else if (name == "forget") {
            repo->forget();
        } else if (name == "reads") {
            cout << table.reads << "\n";
        } else if (name == "team") {
            cin >> team;
            string text;
            for (const auto& p : repo->ofTeam(team))
                text += (text.empty() ? "" : " ") + p->id + ":" + to_string(p->points);
            cout << (text.empty() ? "-" : text) << "\n";
        } else {
            cin >> id;
            n = 0;
            if (name == "add") cin >> n;
            auto player = repo->byId(id);
            if (!player) {
                cout << "none\n";
            } else if (name == "same") {
                bool same = false;
                for (const auto& p : repo->ofTeam(player->team)) same = same || p == player;
                cout << (same ? "same" : "different") << "\n";
            } else {
                player->points += n;
                cout << player->points << "\n";
            }
        }
    }
}
