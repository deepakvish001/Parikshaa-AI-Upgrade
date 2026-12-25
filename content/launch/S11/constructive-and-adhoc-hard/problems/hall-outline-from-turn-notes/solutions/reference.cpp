#include <bits/stdc++.h>
using namespace std;

// Return the corners as {x, y}, or an empty list if no hall has these turns.
vector<pair<int, int>> hallOutline(const string& s) {
    int n = s.size(), difference = 0;
    for (char c : s) difference += c == 'L' ? 1 : -1;
    if (abs(difference) != 4) return {};
    bool mirrored = difference < 0;
    vector<int> left(n), head(n), before(n), after(n), gone(n, 0), todo;
    for (int i = 0, d = 0; i < n; i++) {
        left[i] = (s[i] == 'L') != mirrored;
        d = (d + (left[i] ? 1 : 3)) % 4;
        head[i] = d;
        before[i] = (i + n - 1) % n;
        after[i] = (i + 1) % n;
        todo.push_back(i);
    }
    vector<array<int, 4>> undo;
    int alive = n;
    while (alive > 4) {
        int c = todo.back();
        todo.pop_back();
        int b = before[c], a = before[b];
        if (gone[c] || left[c] || !left[a] || !left[b]) continue;
        int p = before[a];
        after[p] = c;
        before[c] = p;
        gone[a] = gone[b] = 1;
        left[c] = 1;
        alive -= 2;
        undo.push_back({a, b, c, p});
        todo.push_back(after[after[c]]);
        todo.push_back(after[c]);
    }
    // wall i starts at corner i and lies on its own line; n and n + 1 are the two list heads
    vector<int> up(n + 2), down(n + 2);
    auto link = [&](int u, int v) {
        up[u] = v;
        down[v] = u;
    };
    int start = 0;
    while (gone[start]) start++;
    int wall[4];
    for (int i = 0, at = start; i < 4; i++, at = after[at]) wall[head[at]] = at;
    link(n, wall[3]);
    link(wall[3], wall[1]);
    link(wall[1], n);
    link(n + 1, wall[0]);
    link(wall[0], wall[2]);
    link(wall[2], n + 1);
    auto insert = [&](int line, int near, bool forward) {
        int u = forward ? near : down[near], v = up[u];
        link(u, line);
        link(line, v);
    };
    for (int i = (int)undo.size() - 1; i >= 0; i--) {
        auto [a, b, c, p] = undo[i];
        insert(a, c, head[p] < 2);  // viz: bump
        insert(b, p, head[c] < 2);
    }
    vector<int> rank(n);
    for (int listHead = n; listHead < n + 2; listHead++) {
        int number = 0;
        for (int at = up[listHead]; at != listHead; at = up[at]) rank[at] = ++number;
    }
    vector<pair<int, int>> corners(n);
    for (int i = 0; i < n; i++) {
        int u = (i + n - 1) % n, v = i;
        if (head[u] % 2 == 0) swap(u, v);
        int x = rank[u];
        if (mirrored) x = n / 2 + 1 - x;
        corners[i] = {x, rank[v]};  // viz: corner
    }
    return corners;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        string s;
        cin >> s;
        auto corners = hallOutline(s);
        if (corners.empty()) cout << -1 << '\n';
        for (auto& [x, y] : corners) cout << x << ' ' << y << '\n';
    }
    return 0;
}
