#include <bits/stdc++.h>
using namespace std;

struct Crew {
    int r;
    vector<int> teams;
};

struct Tree {
    vector<int> up, jump, depth;

    explicit Tree(int n) : up(n + 1, 0), jump(n + 1, 1), depth(n + 1, 0) { up[1] = 1; }

    // lowest common ancestor with one long jump a station
    int meet(int a, int b) const {
        if (depth[a] < depth[b]) swap(a, b);
        while (depth[a] > depth[b]) a = depth[jump[a]] >= depth[b] ? jump[a] : up[a];
        while (a != b) {
            bool far = jump[a] != jump[b];
            a = far ? jump[a] : up[a];
            b = far ? jump[b] : up[b];
        }
        return a;
    }

    // up[v] is final: give v its depth and its jump
    void hang(int v) {
        int p = up[v], j = jump[p];
        jump[v] = depth[p] - depth[j] == depth[j] - depth[jump[j]] ? jump[j] : p;
        depth[v] = depth[p] + 1;  // viz: hang
    }
};

// tracks holds pairs (u, v). Return one count for each crew.
vector<int> riskyStations(int n, const vector<pair<int, int>>& tracks, vector<Crew> crews) {
    vector<vector<int>> out(n + 1);
    vector<int> waiting(n + 1, 0), order;
    for (auto [u, v] : tracks) {
        out[u].push_back(v);
        waiting[v]++;
    }
    Tree tree(n);
    // tree.up[v]: the last station that all the routes to v pass, folded over the tracks into v
    order.push_back(1);
    for (int i = 0; i < (int)order.size(); i++) {
        int v = order[i];
        if (v != 1) tree.hang(v);
        for (int x : out[v]) {
            tree.up[x] = tree.up[x] ? tree.meet(tree.up[x], v) : v;
            if (--waiting[x] == 0) order.push_back(x);
        }
    }
    // when[v]: the place of v in a walk over the tree
    vector<int> size(n + 1, 1), when(n + 1, 0), place(n + 1, 1);
    for (int i = n - 1; i > 0; i--) size[tree.up[order[i]]] += size[order[i]];
    for (int i = 1; i < n; i++) {
        int v = order[i], p = tree.up[v];
        when[v] = place[p];
        place[p] += size[v];
        place[v] = when[v] + 1;
    }
    vector<int> answer;
    for (Crew& crew : crews) {
        vector<int>& t = crew.teams;
        sort(t.begin(), t.end(), [&](int a, int b) { return when[a] < when[b]; });
        int total = 0, k = (int)t.size(), r = crew.r;
        for (int i = 0; i + r - 1 < k; i++) total += tree.depth[tree.meet(t[i], t[i + r - 1])];
        for (int i = 0; i + r < k; i++) total -= tree.depth[tree.meet(t[i], t[i + r])];
        for (int i = 0; i + r < k; i++) total -= tree.depth[tree.meet(t[i], t[i + r])];
        for (int i = 0; i + r + 1 < k; i++) total += tree.depth[tree.meet(t[i], t[i + r + 1])];
        answer.push_back(total);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, g;
    cin >> n >> m;
    vector<pair<int, int>> tracks(m);
    for (auto& [u, v] : tracks) cin >> u >> v;
    cin >> g;
    vector<Crew> crews(g);
    for (Crew& crew : crews) {
        int k;
        cin >> k >> crew.r;
        crew.teams.resize(k);
        for (int& x : crew.teams) cin >> x;
    }
    for (int x : riskyStations(n, tracks, crews)) cout << x << '\n';
    return 0;
}
