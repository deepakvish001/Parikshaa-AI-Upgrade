#include <bits/stdc++.h>
using namespace std;

struct Group {
    array<int, 30> vec{}, stamp{};

    void add(int z, int t) {
        for (int bit = 29; bit >= 0; bit--) {
            if (!(z >> bit & 1)) continue;
            if (vec[bit] == 0) {
                vec[bit] = z;
                stamp[bit] = t;
                return;
            }
            z ^= vec[bit];
        }
    }
};

// roads[j] = {u, v, w} in opening order; clues[i] = {a, b, c}. Return one t for each clue.
vector<int> earliestRoad(int n, const vector<array<int, 3>>& roads, const vector<array<int, 3>>& clues) {
    int never = roads.size() + 1;
    vector<int> parent(n + 1), joined(n + 1, never), step(n + 1, 0), size(n + 1, 1);
    vector<Group> group(n + 1);
    for (int v = 0; v <= n; v++) parent[v] = v;
    int t = 0;
    for (auto [u, v, w] : roads) {
        t++;
        int x = u, y = v, z = w;
        while (parent[x] != x) {
            z ^= step[x];
            x = parent[x];
        }
        while (parent[y] != y) {
            z ^= step[y];
            y = parent[y];
        }
        if (parent[u] != u && u != x) {
            int zu = 0;
            for (int p = u; p != x; p = parent[p]) zu ^= step[p];
            parent[u] = x;
            step[u] = zu;
        }
        if (x == y) {
            group[x].add(z, t);
            continue;
        }
        if (size[x] > size[y]) swap(x, y);
        parent[x] = y;
        joined[x] = t;
        step[x] = z;
        size[y] += size[x];
        for (int value : group[x].vec)
            if (value) group[y].add(value, t);
    }
    vector<int> out;
    for (auto [a, b, c] : clues) {
        int x = a, y = b, z = c, since = 0;
        while (x != y) {
            if (joined[x] > joined[y]) swap(x, y);
            if (joined[x] == never) break;
            since = joined[x];
            z ^= step[x];
            x = parent[x];
        }
        int answer = -1;
        if (x == y) {
            while (true) {
                int rest = z, when = since;
                for (int bit = 29; bit >= 0; bit--) {
                    if (!(rest >> bit & 1)) continue;
                    if (group[x].vec[bit] == 0) break;
                    rest ^= group[x].vec[bit];
                    when = std::max(when, group[x].stamp[bit]);
                }
                if (rest == 0 && when < joined[x]) {
                    answer = when;
                    break;
                }
                if (joined[x] == never) break;
                since = joined[x];
                x = parent[x];
            }
        }
        out.push_back(answer);  // viz: tell
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<array<int, 3>> roads(m), clues(q);
    for (auto& r : roads) cin >> r[0] >> r[1] >> r[2];
    for (auto& r : clues) cin >> r[0] >> r[1] >> r[2];
    for (int v : earliestRoad(n, roads, clues)) cout << v << '\n';
    return 0;
}
