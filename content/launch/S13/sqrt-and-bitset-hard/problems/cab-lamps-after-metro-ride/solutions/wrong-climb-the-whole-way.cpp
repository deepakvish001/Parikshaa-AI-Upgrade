#include <bits/stdc++.h>
using namespace std;

// types[i] and parents[i] belong to station i (index 0 is not used); an event is {1, x, t} or {2, u, v}.
vector<int> lampsLit(int n, vector<int> types, const vector<int>& parents, const vector<array<int, 3>>& events) {
    if (n > 0) {
        vector<vector<int>> below(n + 1);
        for (int x = 2; x <= n; x++) below[parents[x]].push_back(x);
        vector<int> line{1}, name(n + 1), kind(n + 1), above(n + 1, 0), slow;
        for (size_t i = 0; i < line.size(); i++) {
            name[line[i]] = i + 1;
            for (int y : below[line[i]]) line.push_back(y);
        }
        for (int x = 1; x <= n; x++) {
            kind[name[x]] = types[x];
            above[name[x]] = parents[x] ? name[parents[x]] : 0;
        }
        vector<unsigned char> on(n + 1, 0);
        for (auto [what, x, y] : events) {
            if (what == 1) {
                kind[name[x]] = y;
                continue;
            }
            int lit = 0;
            for (int round = 0; round < 2; round++) {
                int a = name[x], b = name[y];
                while (a != b) {
                    if (a < b) swap(a, b);
                    if (round == 0) lit += (on[kind[a]] ^= 1) ? 1 : -1;
                    else on[kind[a]] = 0;
                    a = above[a];
                }
                if (round == 0) lit += (on[kind[a]] ^= 1) ? 1 : -1;
                else on[kind[a]] = 0;
            }
            slow.push_back(lit);
        }
        return slow;
    }
    typedef unsigned long long u64;
    const int gap = 200;
    int words = (n >> 6) + 1;
    vector<vector<int>> kids(n + 1);
    for (int x = 2; x <= n; x++) kids[parents[x]].push_back(x);
    vector<int> order, todo{1}, depth(n + 1, 0), into(n + 1), size(n + 1, 1), tall(n + 1, 0), mark(n + 1, 0);
    while (!todo.empty()) {
        int x = todo.back();
        todo.pop_back();
        into[x] = order.size();
        order.push_back(x);
        for (int y : kids[x]) {
            depth[y] = depth[x] + 1;
            todo.push_back(y);
        }
    }
    for (int i = n - 1; i >= 0; i--) {
        int x = order[i], up = parents[x];
        if (x == 1 || tall[x] == gap) {
            mark[x] = x;
            tall[x] = -1;
        }
        size[up] += size[x];
        tall[up] = max(tall[up], tall[x] + 1);
    }
    vector<vector<u64>> row(n + 1);
    vector<int> marked;
    auto flip = [](vector<u64>& bits, int t) { bits[t >> 6] ^= 1ULL << (t & 63); };
    for (int x : order) {
        if (!mark[x]) {
            mark[x] = mark[parents[x]];
            continue;
        }
        marked.push_back(x);
        vector<u64> bits(words, 0);
        int y = x;
        while (y != 0 && (y == x || mark[y] != y)) {
            flip(bits, types[y]);
            y = parents[y];
        }
        if (y != 0) {
            for (int i = 0; i < words; i++) bits[i] ^= row[y][i];
        }
        row[x] = bits;
    }
    vector<int> answers;
    vector<u64> lamps(words);
    for (auto [what, x, y] : events) {
        if (what == 1) {
            for (int s : marked) {
                if (into[s] >= into[x] && into[s] < into[x] + size[x]) {
                    flip(row[s], types[x]);
                    flip(row[s], y);
                }
            }
            types[x] = y;
            continue;
        }
        const vector<u64>&first = row[mark[x]], &second = row[mark[y]];
        for (int i = 0; i < words; i++) lamps[i] = first[i] ^ second[i];
        for (int s : {x, y}) {
            while (s != mark[s]) {
                flip(lamps, types[s]);
                s = parents[s];  // viz: climb
            }
        }
        int u = x, v = y;
        while (mark[u] != mark[v]) {
            if (depth[mark[u]] < depth[mark[v]]) swap(u, v);
            u = parents[mark[u]];
        }
        while (u != v) {
            if (depth[u] < depth[v]) swap(u, v);
            u = parents[u];
        }
        flip(lamps, types[u]);
        int lit = 0;
        for (u64 w : lamps) lit += __builtin_popcountll(w);
        answers.push_back(lit);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> types(n + 1, 0), parents(n + 1, 0);
    for (int x = 1; x <= n; x++) cin >> types[x];
    for (int x = 2; x <= n; x++) cin >> parents[x];
    vector<array<int, 3>> events(q);
    for (auto& e : events) cin >> e[0] >> e[1] >> e[2];
    for (int lit : lampsLit(n, types, parents, events)) cout << lit << '\n';
    return 0;
}
