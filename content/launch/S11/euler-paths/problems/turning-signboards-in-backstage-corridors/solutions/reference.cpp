#include <bits/stdc++.h>
using namespace std;

// corridors[i] = {u, v} is corridor i + 1. Return the corridor of each move in times.
vector<int> signboardWalk(int n, const vector<pair<int, int>>& corridors, const vector<long long>& times) {
    int m = corridors.size();
    vector<vector<int>> exits(n + 1);
    vector<int> head(m + 1), board(n + 1, 0), last(m + 1, -1), moves;
    for (int i = 1; i <= m; i++) {
        exits[corridors[i - 1].first].push_back(i);
        head[i] = corridors[i - 1].second;
    }
    int door = 1, first = 0, step = 0;
    while (step - first < m) {
        int at = board[door];
        int c = exits[door][at];
        board[door] = at + 1 < (int)exits[door].size() ? at + 1 : 0;
        if (last[c] >= first) first = last[c] + 1;
        last[c] = step;
        moves.push_back(c);  // viz: move
        door = head[c];
        step++;
    }
    vector<int> out;
    for (long long t : times) {
        long long i = t - 1;
        if (i >= step) i = first + (i - first) % m;
        out.push_back(moves[i]);
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<pair<int, int>> corridors(m);
    for (auto& c : corridors) cin >> c.first >> c.second;
    vector<long long> times(q);
    for (auto& t : times) cin >> t;
    for (int c : signboardWalk(n, corridors, times)) cout << c << ' ';
    cout << '\n';
    return 0;
}
