#include <iostream>
#include <map>
#include <set>
#include <string>
#include <tuple>
using namespace std;

struct Team {
    string name;
    int points;
    int faults;
};

bool operator<(const Team& a, const Team& b) {
    return tie(b.points, a.faults, a.name) < tie(a.points, b.faults, b.name);
}

int main() {
    int n, q;
    cin >> n >> q;
    set<Team> board;
    map<string, Team> byName;
    for (int i = 0; i < n; i++) {
        Team t;
        cin >> t.name >> t.points >> t.faults;
        board.insert(t);
        byName[t.name] = t;
    }
    while (q--) {
        string name;
        int dp, df;
        cin >> name >> dp >> df;
        Team& t = byName[name];
        board.erase(t);
        t.points += dp;
        t.faults += df;
        board.insert(t);
        cout << board.begin()->name << ' ' << board.rbegin()->name << '\n';
    }
    for (const Team& t : board) cout << t.name << ' ' << t.points << ' ' << t.faults << '\n';
    return 0;
}
