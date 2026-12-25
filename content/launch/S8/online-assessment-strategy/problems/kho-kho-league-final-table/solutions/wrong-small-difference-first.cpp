#include <bits/stdc++.h>
using namespace std;

struct Row {
    string name;
    int points;
    int diff;
};

// Return the teams in table order.
vector<Row> finalTable(const vector<string>& home, const vector<int>& hs, const vector<string>& away, const vector<int>& as) {
    map<string, pair<int, int>> team;
    for (size_t i = 0; i < home.size(); i++) {
        for (int side = 0; side < 2; side++) {
            const string& name = side == 0 ? home[i] : away[i];
            int mine = side == 0 ? hs[i] : as[i];
            int other = side == 0 ? as[i] : hs[i];
            int won = mine > other ? 3 : (mine == other ? 1 : 0);
            team[name].first += won;  // viz: add
            team[name].second += mine - other;
        }
    }
    vector<Row> rows;
    for (auto& [name, p] : team) rows.push_back({name, p.first, p.second});
    sort(rows.begin(), rows.end(), [](const Row& a, const Row& b) {
        if (a.points != b.points) return a.points > b.points;
        if (a.diff != b.diff) return a.diff < b.diff;
        return a.name < b.name;
    });
    return rows;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> home(n), away(n);
    vector<int> hs(n), as(n);
    for (int i = 0; i < n; i++) cin >> home[i] >> hs[i] >> away[i] >> as[i];
    for (const Row& r : finalTable(home, hs, away, as)) cout << r.name << ' ' << r.points << ' ' << r.diff << '\n';
    return 0;
}
