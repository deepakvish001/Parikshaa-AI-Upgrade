#include <bits/stdc++.h>
using namespace std;

pair<int, int> stillLit(int n, const vector<pair<int, int>>& corridors, const vector<int>& offices) {
    vector<vector<int>> near(n + 1);
    for (auto& c : corridors) {
        near[c.first].push_back(c.second);
        near[c.second].push_back(c.first);
    }
    vector<int> office(n + 1, 0), cnt(n + 1, 0), lit(n + 1, 1), ready;
    for (int room : offices) office[room] = 1;
    for (int r = 1; r <= n; r++) {
        cnt[r] = near[r].size();
        if (!office[r] && cnt[r] <= 1) ready.push_back(r);
    }
    int rooms = n, halls = corridors.size();
    for (size_t i = 0; i < ready.size(); i++) {
        int room = ready[i];
        lit[room] = 0;
        rooms--;
        halls -= cnt[room];  // viz: off
        for (int x : near[room]) {
            if (lit[x]) {
                cnt[x]--;
                if (cnt[x] == 1 && !office[x]) ready.push_back(x);
            }
        }
    }
    return {rooms, halls};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<int> offices(k);
    for (int& room : offices) cin >> room;
    vector<pair<int, int>> corridors(m);
    for (auto& c : corridors) cin >> c.first >> c.second;
    auto [rooms, halls] = stillLit(n, corridors, offices);
    cout << rooms << ' ' << halls << '\n';
    return 0;
}
