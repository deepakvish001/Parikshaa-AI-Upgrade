#include <bits/stdc++.h>
using namespace std;

class Team;

class Player {
    string name_;
    int goals_ = 0;
    Team* team_ = nullptr;

public:
    explicit Player(string name) : name_(move(name)) {}
    string name() const { return name_; }
    void score(int n) { goals_ += n; }
    int goals() const { return goals_; }
    Team* team() const { return team_; }
    void setTeam(Team* team) { team_ = team; }
};

class Team {
    string name_;
    size_t places;
    vector<shared_ptr<Player>> members;

public:
    Team(string name, int places) : name_(move(name)), places(places) {}
    string name() const { return name_; }
    bool sign(shared_ptr<Player> player) {
        Team* old = player->team();
        if (old == this || members.size() == places) return false;
        if (old) old->release(player);
        player->setTeam(this);
        members.push_back(move(player));
        return true;
    }
    bool release(shared_ptr<Player> player) {
        if (player->team() != this) return false;
        members.erase(find(members.begin(), members.end(), player));
        player->setTeam(nullptr);
        return true;
    }
    vector<string> players() const {
        vector<string> names;
        for (const auto& player : members) names.push_back(player->name());
        return names;
    }
    int goals() const {
        int sum = 0;
        for (const auto& player : members) sum += player->goals();
        return sum;
    }
    void disband() {
        for (const auto& player : members) player->setTeam(nullptr);
        members.clear();
    }
};

// ---- The program around your classes. ----
int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<Player>> players;
    map<string, shared_ptr<Team>> teams;
    while (q--) {
        string name, a, b;
        cin >> name >> a;
        bool both = name == "sign" || name == "release";
        if (both || name == "team" || name == "score") cin >> b;
        if (name == "player") {
            if (players.count(a)) cout << "taken\n";
            else players[a] = make_shared<Player>(a);
            continue;
        }
        if (name == "team") {
            if (teams.count(a)) cout << "taken\n";
            else teams[a] = make_shared<Team>(a, stoi(b));
            continue;
        }
        bool onPlayer = name == "score" || name == "where" || name == "scored";
        if ((!onPlayer && !teams.count(a)) || ((onPlayer || both) && !players.count(both ? b : a))) {
            cout << "unknown\n";
            continue;
        }
        if (name == "sign") cout << (teams[a]->sign(players[b]) ? "yes\n" : "no\n");
        else if (name == "release") cout << (teams[a]->release(players[b]) ? "yes\n" : "no\n");
        else if (name == "score") players[a]->score(stoi(b));
        else if (name == "where") cout << (players[a]->team() ? players[a]->team()->name() : "free") << "\n";
        else if (name == "scored") cout << players[a]->goals() << "\n";
        else if (name == "goals") cout << teams[a]->goals() << "\n";
        else if (name == "players") {
            vector<string> names = teams[a]->players();
            if (names.empty()) cout << "-";
            for (size_t i = 0; i < names.size(); i++) cout << (i ? " " : "") << names[i];
            cout << "\n";
        } else {
            teams[a]->disband();
            teams.erase(a);
        }
    }
}
