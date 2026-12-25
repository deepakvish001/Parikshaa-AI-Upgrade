#include <algorithm>
#include <iostream>
#include <map>
#include <set>
#include <string>
#include <vector>
using namespace std;

struct Team {
    string name;
    int points;
    int rate;
};

struct TableOrder {
    bool operator()(const Team& a, const Team& b) const {
        if (a.points != b.points) return a.points > b.points;
        if (a.rate != b.rate) return a.rate > b.rate;
        return a.name < b.name;
    }
};

class Table {
    map<string, Team> byName;
    set<Team, TableOrder> order;

public:
    void play(const string& name, int p, int r) {
        auto it = byName.find(name);
        if (it == byName.end()) it = byName.insert({name, Team{name, 0, 0}}).first;
        else order.erase(it->second);
        it->second.points += p;
        it->second.rate += r;
        order.insert(it->second);
    }
    vector<string> top(int k) const {
        vector<Team> all;
        for (const auto& e : byName) all.push_back(e.second);
        sort(all.begin(), all.end(), TableOrder());
        vector<string> names;
        for (size_t i = 0; i < all.size() && (int)names.size() < k; i++) names.push_back(all[i].name);
        return names;
    }
    string bottom() const {
        if (order.empty()) return "none";
        return order.rbegin()->name;
    }
};

void printNames(const vector<string>& names) {
    if (names.empty()) cout << "none";
    for (size_t i = 0; i < names.size(); i++) cout << (i ? " " : "") << names[i];
    cout << '\n';
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, q;
    cin >> m >> q;
    set<Team, TableOrder> registered;
    for (int i = 0; i < m; i++) {
        Team t;
        cin >> t.name >> t.points >> t.rate;
        registered.insert(t);
    }
    vector<string> all;
    for (const Team& t : registered) all.push_back(t.name);
    printNames(all);
    Table table;
    while (q--) {
        int kind;
        cin >> kind;
        if (kind == 1) {
            string name;
            int p, r;
            cin >> name >> p >> r;
            table.play(name, p, r);
            printNames(table.top(1));
        } else if (kind == 2) {
            int k;
            cin >> k;
            printNames(table.top(k));
        } else {
            cout << table.bottom() << '\n';
        }
    }
    return 0;
}
