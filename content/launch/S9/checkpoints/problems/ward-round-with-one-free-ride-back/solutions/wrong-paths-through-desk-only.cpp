#include <bits/stdc++.h>
using namespace std;

int fewestWalks(int n, const vector<pair<int, int>>& corridors, const vector<int>& rooms) {
    vector<vector<int>> near(n + 1);
    for (auto& c : corridors) {
        near[c.first].push_back(c.second);
        near[c.second].push_back(c.first);
    }
    vector<int> parent(n + 1, 0), order = {1}, down(n + 1, 0);
    for (size_t i = 0; i < order.size(); i++) {
        int room = order[i];
        for (int other : near[room])
            if (other != parent[room]) {
                parent[other] = room;
                order.push_back(other);
            }
    }
    vector<char> needed(n + 1, 0);
    for (int room : rooms) needed[room] = 1;
    int used = 0, longest = 0;
    for (int i = n - 1; i > 0; i--) {
        int room = order[i];
        if (!needed[room]) continue;
        int up = parent[room];
        needed[up] = 1;
        used++;
        if (up == 1) longest = max(longest, down[up] + down[room] + 1);
        else longest = max(longest, down[room] + 1);
        down[up] = max(down[up], down[room] + 1);
    }
    return 2 * used - longest;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> corridors(n - 1);
    for (auto& c : corridors) cin >> c.first >> c.second;
    vector<int> rooms(m);
    for (int& r : rooms) cin >> r;
    cout << fewestWalks(n, corridors, rooms) << '\n';
    return 0;
}
