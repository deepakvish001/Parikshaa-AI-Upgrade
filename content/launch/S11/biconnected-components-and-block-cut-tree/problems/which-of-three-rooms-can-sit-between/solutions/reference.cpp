#include <bits/stdc++.h>
using namespace std;

// Return one string of three characters ('0' or '1') for every question {a, b, c}.
vector<string> middleRooms(int n, const vector<pair<int, int>>& edges, const vector<array<int, 3>>& queries) {
    vector<vector<int>> near(n + 1);
    for (auto& e : edges) {
        near[e.first].push_back(e.second);
        near[e.second].push_back(e.first);
    }
    vector<int> disc(n + 1, 0), low(n + 1, 0), up(n + 1, 0), at(n + 1, 0);
    vector<int> work = {1}, stk, heads;
    vector<vector<int>> blocks;
    int timer = 1;
    disc[1] = low[1] = 1;
    while (!work.empty()) {
        int room = work.back();
        if (at[room] < (int)near[room].size()) {
            int to = near[room][at[room]++];
            if (!disc[to]) {
                disc[to] = low[to] = ++timer;
                up[to] = room;
                stk.push_back(to);
                work.push_back(to);
            } else if (to != up[room]) {
                low[room] = min(low[room], disc[to]);
            }
            continue;
        }
        work.pop_back();
        int p = up[room];
        if (!p) continue;
        low[p] = min(low[p], low[room]);
        if (low[room] >= disc[p]) {
            vector<int> members;
            do {
                members.push_back(stk.back());
                stk.pop_back();
            } while (members.back() != room);
            heads.push_back(p);
            blocks.push_back(members);
        }
    }
    int total = n + blocks.size() + 1;
    vector<array<int, 16>> jump(total);
    vector<int> depth(total, 0);
    auto place = [&](int x, int p) {
        depth[x] = depth[p] + 1;
        jump[x][0] = p;
        for (int k = 1; k < 16; k++) jump[x][k] = jump[jump[x][k - 1]][k - 1];
    };
    jump[1].fill(1);
    for (int k = (int)blocks.size() - 1; k >= 0; k--) {
        place(n + 1 + k, heads[k]);
        for (int x : blocks[k]) place(x, n + 1 + k);
    }
    auto dist = [&](int x, int y) {
        int sum = depth[x] + depth[y];
        if (depth[x] < depth[y]) swap(x, y);
        int gap = depth[x] - depth[y];
        for (int k = 0; k < 16; k++)
            if (gap >> k & 1) x = jump[x][k];
        if (x != y) {
            for (int k = 15; k >= 0; k--)
                if (jump[x][k] != jump[y][k]) {
                    x = jump[x][k];
                    y = jump[y][k];
                }
            x = jump[x][0];
        }
        return sum - 2 * depth[x];
    };
    vector<string> answers;
    for (auto& t : queries) {
        int ab = dist(t[0], t[1]), ac = dist(t[0], t[2]), bc = dist(t[1], t[2]);
        string text;
        for (int spare : {ab + ac - bc, ab + bc - ac, ac + bc - ab}) {  // viz: ask
            text += spare <= 2 ? '1' : '0';
        }
        answers.push_back(text);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<pair<int, int>> edges(m);
    for (auto& e : edges) cin >> e.first >> e.second;
    vector<array<int, 3>> queries(q);
    for (auto& t : queries) cin >> t[0] >> t[1] >> t[2];
    for (const string& s : middleRooms(n, edges, queries)) cout << s << '\n';
    return 0;
}
