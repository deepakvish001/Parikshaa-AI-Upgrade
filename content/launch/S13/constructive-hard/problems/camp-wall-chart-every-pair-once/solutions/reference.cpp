#include <bits/stdc++.h>
using namespace std;

// Return m lists: the players on seats 1..m+1 for each day.
vector<vector<int>> campSheets(int m, const vector<pair<int, int>>& lines) {
    vector<vector<int>> adj(m + 2);
    for (auto& e : lines) {
        adj[e.first].push_back(e.second);
        adj[e.second].push_back(e.first);
    }
    vector<int> side(m + 2, -1), label(m + 2, 0), todo = {1};
    side[1] = 0;
    for (size_t i = 0; i < todo.size(); i++)
        for (int u : adj[todo[i]])
            if (side[u] < 0) {
                side[u] = 1 - side[todo[i]];
                todo.push_back(u);
            }
    int start = 1;
    for (int v = 1; v <= m + 1; v++) {
        int inner = 0;
        for (int u : adj[v]) inner += adj[u].size() > 1;
        if (adj[v].size() > 1 && inner < 2) start = v;
    }
    vector<int> order = {start};
    int v = start, before = 0;
    while (v) {
        int then = 0;
        for (int u : adj[v]) {
            if (adj[u].size() == 1) order.push_back(u);
            else if (u != before) then = u;
        }
        if (then) order.push_back(then);
        before = v;
        v = then;
    }
    if (m == 1) order = {1, 2};
    int used[2] = {0, 0};
    for (int seat : order) {
        label[seat] = used[side[seat]]++;  // viz: label
    }
    vector<vector<int>> sheets(m, vector<int>(m + 1));
    for (int day = 0; day < m; day++)
        for (int s = 1; s <= m + 1; s++) sheets[day][s - 1] = (label[s] + (side[s] ? m - day : day)) % m + 1;
    return sheets;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    vector<pair<int, int>> lines(m);
    for (auto& e : lines) cin >> e.first >> e.second;
    for (auto& sheet : campSheets(m, lines)) {
        for (size_t i = 0; i < sheet.size(); i++) cout << sheet[i] << (i + 1 < sheet.size() ? ' ' : '\n');
    }
    return 0;
}
