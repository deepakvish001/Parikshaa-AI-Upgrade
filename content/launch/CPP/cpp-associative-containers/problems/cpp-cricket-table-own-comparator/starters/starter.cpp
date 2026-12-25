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

// Write struct TableOrder and class Table here.
struct TableOrder {
    bool operator()(const Team& a, const Team& b) const { return a.name < b.name; }
};
class Table {
public:
    void play(const string& name, int p, int r) {}
    vector<string> top(int k) const { return {}; }
    string bottom() const { return "none"; }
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
