#include <bits/stdc++.h>
using namespace std;

class Player;
class Team;

class Contract {
public:
    Contract(Player* player, Team* team, int season, int fee) {} // TODO
    Player* player() const { return nullptr; }
    Team* team() const { return nullptr; }
    int season() const { return 0; }
    int fee() const { return 0; }
    bool changeFee(int fee) { return false; }
};

class Player {
public:
    explicit Player(const string& name) {}
    string name() const { return ""; }
    shared_ptr<Contract> contractIn(int season) const { return nullptr; }
    vector<shared_ptr<Contract>> contracts() const { return {}; }
    int earned() const { return 0; }
};

class Team {
public:
    Team(const string& name, int budget) {}
    string name() const { return ""; }
    int budget() const { return 0; }
    string sign(Player* player, int season, int fee) { return ""; }
    bool cancel(Player* player, int season) { return false; }
    vector<shared_ptr<Contract>> contracts(int season) const { return {}; }
    int spent(int season) const { return 0; }
};

// ---- The program around your classes. ----
void show(const vector<string>& words) {
    if (words.empty()) cout << "-";
    for (size_t i = 0; i < words.size(); i++) cout << (i ? " " : "") << words[i];
}

int main() {
    map<string, Team> teams;
    map<string, Player> players;
    auto player = [&](const string& name) { return &players.try_emplace(name, name).first->second; };
    int q;
    cin >> q;
    while (q--) {
        string what, a, p;
        int x, y;
        cin >> what >> a;
        vector<string> words;
        if (what == "team") { cin >> x; teams.try_emplace(a, a, x); continue; }
        if (what == "sign") { cin >> p >> x >> y; cout << teams.at(a).sign(player(p), x, y); }
        else if (what == "cancel") { cin >> p >> x; cout << (teams.at(a).cancel(player(p), x) ? "yes" : "no"); }
        else if (what == "fee") {
            cin >> x >> y;
            auto c = player(a)->contractIn(x);
            cout << (!c ? "none" : c->changeFee(y) ? "yes" : "no");
        } else if (what == "squad") {
            cin >> x;
            for (const auto& c : teams.at(a).contracts(x)) words.push_back(c->player()->name() + ":" + to_string(c->fee()));
            show(words);
        } else if (what == "career") {
            for (const auto& c : player(a)->contracts())
                words.push_back(to_string(c->season()) + ":" + c->team()->name() + ":" + to_string(c->fee()));
            show(words);
        } else if (what == "spent") { cin >> x; cout << teams.at(a).spent(x); }
        else cout << player(a)->earned();
        cout << "\n";
    }
}
