#include <bits/stdc++.h>
using namespace std;

class Player;
class Team;

class Contract {
    Player* who;
    Team* where;
    int year, pay;

public:
    Contract(Player* player, Team* team, int season, int fee) : who(player), where(team), year(season), pay(fee) {}
    Player* player() const { return who; }
    Team* team() const { return where; }
    int season() const { return year; }
    int fee() const { return pay; }
    bool changeFee(int fee);
};

class Player {
    string label;
    map<int, shared_ptr<Contract>> bySeason;
    friend class Team;

public:
    explicit Player(const string& name) : label(name) {}
    string name() const { return label; }
    shared_ptr<Contract> contractIn(int season) const {
        auto it = bySeason.find(season);
        return it == bySeason.end() ? nullptr : it->second;
    }
    vector<shared_ptr<Contract>> contracts() const {
        vector<shared_ptr<Contract>> all;
        for (const auto& [season, c] : bySeason) all.push_back(c);
        return all;
    }
    int earned() const {
        int sum = 0;
        for (const auto& [season, c] : bySeason) sum += c->fee();
        return sum;
    }
};

class Team {
    string label;
    int limit;
    vector<shared_ptr<Contract>> signedOnes;

public:
    Team(const string& name, int budget) : label(name), limit(budget) {}
    string name() const { return label; }
    int budget() const { return limit; }
    string sign(Player* player, int season, int fee) {
        if (player->contractIn(season)) return "taken";
        if (spent(season) + fee > limit) return "budget";
        auto contract = make_shared<Contract>(player, this, season, fee);
        signedOnes.push_back(contract);
        player->bySeason[season] = contract;
        return "ok";
    }
    bool cancel(Player* player, int season) {
        auto contract = player->contractIn(season);
        if (!contract || contract->team() != this) return false;
        signedOnes.erase(find(signedOnes.begin(), signedOnes.end(), contract));
        player->bySeason.erase(season);
        return true;
    }
    vector<shared_ptr<Contract>> contracts(int season) const {
        vector<shared_ptr<Contract>> found;
        for (const auto& c : signedOnes) if (c->season() == season) found.push_back(c);
        return found;
    }
    int spent(int season) const {
        int sum = 0;
        for (const auto& c : contracts(season)) sum += c->fee();
        return sum;
    }
};

bool Contract::changeFee(int fee) {
    if (where->spent(year) - pay + fee > where->budget()) return false;
    pay = fee;
    return true;
}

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
