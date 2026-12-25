#include <bits/stdc++.h>
using namespace std;

struct Hall {
    vector<pair<int, int>> ends;
    vector<vector<int>> at;  // at[player][day] = game
    vector<int> day;

    // the games of days p and q that hang together, from player x who is free on day q
    vector<int> walk(int x, int p, int q) {
        vector<int> path;
        int now = p;
        while (at[x][now] >= 0) {
            int game = at[x][now];
            path.push_back(game);
            x = ends[game].first + ends[game].second - x;
            now = p + q - now;
        }
        return path;
    }

    void turn(const vector<int>& path, int p, int q) {
        for (int g : path) at[ends[g].first][day[g]] = at[ends[g].second][day[g]] = -1;
        for (int g : path) {
            day[g] = p + q - day[g];
            at[ends[g].first][day[g]] = at[ends[g].second][day[g]] = g;
        }
    }

    int freeDay(int x) {
        int d = 0;
        while (at[x][d] >= 0) d++;
        return d;
    }
};

// games[i] = {x, y}, both from 1. Return {number of days, the day of each game}.
pair<int, vector<int>> planDays(int a, int b, int k, const vector<pair<int, int>>& games) {
    int m = games.size();
    Hall h;
    vector<int> load(a + b, 0);
    int days = (m + k - 1) / k;
    for (auto [x, y] : games) {
        h.ends.push_back({x - 1, a + y - 1});
        days = max(days, max(++load[x - 1], ++load[a + y - 1]));
    }
    {
        vector<vector<char>> busy(a + b);
        vector<int> used, plan;
        for (auto [u, v] : h.ends) {
            size_t d = 0;
            while (d < used.size() && (used[d] >= k || busy[u][d] || busy[v][d])) d++;
            if (d == used.size()) {
                used.push_back(0);
                for (auto& row : busy) row.push_back(0);
            }
            used[d]++;
            busy[u][d] = busy[v][d] = 1;
            plan.push_back(d + 1);
        }
        return {(int)used.size(), plan};
    }
    h.at.assign(a + b, vector<int>(days, -1));
    h.day.assign(m, -1);
    for (int i = 0; i < m; i++) {
        auto [u, v] = h.ends[i];
        int p = h.freeDay(u), q = h.freeDay(v);
        if (h.at[v][p] >= 0) h.turn(h.walk(v, p, q), p, q);
        h.day[i] = p;  // viz: game
        h.at[u][p] = h.at[v][p] = i;
    }
    vector<int> held(days, 0);
    for (int d : h.day) held[d]++;
    int q = 0;
    for (int p = 0; p < days; p++) {
        while (held[p] > k) {
            while (held[q] >= k) q++;
            for (int x = 0; x < a && held[p] > k && held[q] < k; x++) {
                if (h.at[x][p] < 0 || h.at[x][q] >= 0) continue;
                vector<int> path = h.walk(x, p, q);
                if (path.size() % 2 == 1) {
                    h.turn(path, p, q);
                    held[p]--;
                    held[q]++;
                }
            }
        }
    }
    for (int& d : h.day) d++;
    return {days, h.day};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int a, b, m, k;
    cin >> a >> b >> m >> k;
    vector<pair<int, int>> games(m);
    for (auto& g : games) cin >> g.first >> g.second;
    auto [days, day] = planDays(a, b, k, games);
    string out = to_string(days) + "\n";
    for (int d : day) out += to_string(d) + " ";
    cout << out << '\n';
    return 0;
}
