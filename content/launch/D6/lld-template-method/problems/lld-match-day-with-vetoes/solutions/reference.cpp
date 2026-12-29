#include <bits/stdc++.h>
using namespace std;

class Table {
    map<string, int> sums;

public:
    void add(const string& team, int points) { sums[team] += points; }
    int points(const string& team) { return sums[team]; }
};

class MatchDay {
    Table& table;

    string decide(const string& home, const string& away, const vector<int>& goals) {
        if (!mayStart(home, away)) return "called-off";
        int h = 0, a = 0;
        for (size_t i = 0; i < goals.size(); i += 2) {
            if (!mayGoOn((int)i / 2 + 1, h, a)) return "abandoned";
            h += goals[i];
            a += goals[i + 1];
        }
        if (!accepts(h, a)) return "replay";
        if (h == a) {
            table.add(home, 1);
            table.add(away, 1);
        } else {
            table.add(h > a ? home : away, winPoints());
        }
        return to_string(h) + "-" + to_string(a);
    }

public:
    explicit MatchDay(Table& table) : table(table) {}
    virtual ~MatchDay() = default;
    string play(const string& home, const string& away, const vector<int>& goals) {
        string result = decide(home, away, goals);
        announce(result);
        return result;
    }

protected:
    virtual int winPoints() = 0;
    virtual bool mayStart(const string&, const string&) { return true; }
    virtual bool mayGoOn(int, int, int) { return true; }
    virtual bool accepts(int, int) { return true; }
    virtual void announce(const string&) {}
};

class LeagueDay : public MatchDay {
public:
    using MatchDay::MatchDay;

protected:
    int winPoints() override { return 3; }
};

class KnockoutDay : public MatchDay {
public:
    using MatchDay::MatchDay;

protected:
    int winPoints() override { return 1; }
    bool accepts(int homeGoals, int awayGoals) override { return homeGoals != awayGoals; }
};

// ---- The program around your classes. ----
vector<string> told;

class LimitDay : public LeagueDay {
    int parts, gap;

public:
    LimitDay(Table& table, int parts, int gap) : LeagueDay(table), parts(parts), gap(gap) {}

protected:
    bool mayGoOn(int part, int homeGoals, int awayGoals) override {
        return part <= parts && abs(homeGoals - awayGoals) < gap;
    }
    void announce(const string& result) override { told.push_back(result); }
};

class GateDay : public KnockoutDay {
    string team;

public:
    GateDay(Table& table, string team) : KnockoutDay(table), team(team) {}

protected:
    bool mayStart(const string& home, const string& away) override { return team != home && team != away; }
    void announce(const string& result) override { told.push_back(result); }
};

int main() {
    int q;
    cin >> q;
    Table table;
    shared_ptr<MatchDay> day = make_shared<LeagueDay>(table);
    while (q--) {
        string name, a, b;
        cin >> name;
        if (name == "play") {
            int k;
            cin >> a >> b >> k;
            vector<int> goals(2 * k);
            for (int& g : goals) cin >> g;
            cout << day->play(a, b, goals) << "\n";
        } else if (name == "points") {
            cin >> a;
            cout << table.points(a) << "\n";
        } else if (name == "told") {
            if (told.empty()) cout << "-";
            for (size_t i = 0; i < told.size(); i++) cout << (i ? " " : "") << told[i];
            cout << "\n";
            told.clear();
        } else {
            int parts, gap;
            cin >> a;
            if (a == "league") day = make_shared<LeagueDay>(table);
            else if (a == "knockout") day = make_shared<KnockoutDay>(table);
            else if (a == "limit") { cin >> parts >> gap; day = make_shared<LimitDay>(table, parts, gap); }
            else { cin >> b; day = make_shared<GateDay>(table, b); }
        }
    }
}
