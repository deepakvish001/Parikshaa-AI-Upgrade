#include <bits/stdc++.h>
using namespace std;

// teacher[i] and motif[i] are for weaver i, 1..n. questions[j] = {v, k}.
vector<int> generationsNeeded(int n, const vector<int>& teacher, const vector<int>& motif, const vector<pair<int, int>>& questions) {
    vector<int> size(n + 1, 1), heavy(n + 1, 0), place(n + 1, 0), freeAt(n + 1, 0), depth(n + 1, 1), order(n, 1);
    for (int v = n; v > 1; v--) {
        int p = teacher[v];
        size[p] += size[v];
        if (!heavy[p] || size[v] > size[heavy[p]]) heavy[p] = v;
    }
    freeAt[1] = 1;
    for (int v = 2; v <= n; v++) {
        int p = teacher[v];
        depth[v] = depth[p] + 1;
        place[v] = freeAt[p];
        freeAt[p] += size[v];
        freeAt[v] = place[v] + 1;
        order[place[v]] = v;
    }
    vector<vector<pair<int, int>>> asked(n + 1);
    for (size_t j = 0; j < questions.size(); j++) asked[questions[j].first].push_back({(int)j, questions[j].second});
    vector<int> out(questions.size(), -1), first(n + 1, 0), tree(n + 1, 0);
    int step = 1 << __lg(n);
    auto change = [&](int d, int by) {
        for (; d <= n; d += d & -d) tree[d] += by;
    };
    for (int head = 1; head <= n; head++) {
        if (head > 1 && heavy[teacher[head]] == head) continue;
        vector<int> chain;
        for (int v = head; v; v = heavy[v]) chain.push_back(v);
        int kinds = 0, from = 0, to = 0;
        auto add = [&](int u) {
            int c = motif[u], d = depth[u];
            if (!first[c]) kinds++;
            else if (d < first[c]) change(first[c], -1);
            else return;
            first[c] = d;
            change(d, 1);  // viz: mark
        };
        for (int x = (int)chain.size() - 1; x >= 0; x--) {
            int v = chain[x], start = place[v], end = place[v] + size[v];
            if (to) {
                for (int i = start; i < from; i++) add(order[i]);
                for (int i = to; i < end; i++) add(order[i]);
            } else {
                for (int i = start; i < end; i++) add(order[i]);
            }
            from = start;
            to = end;
            for (auto [j, k] : asked[v]) {
                if (k > kinds) continue;
                int at = 0, need = k;
                for (int jump = step; jump; jump >>= 1)
                    if (at + jump <= n && tree[at + jump] < need) {
                        at += jump;
                        need -= tree[at];
                    }
                out[j] = at + 1 - depth[v];  // viz: find
            }
        }
        for (int i = from; i < to; i++) {
            int c = motif[order[i]];
            if (first[c]) {
                change(first[c], -1);
                first[c] = 0;
            }
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> motif(n + 1, 0), teacher(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> motif[i];
    for (int i = 2; i <= n; i++) cin >> teacher[i];
    vector<pair<int, int>> questions(q);
    for (auto& p : questions) cin >> p.first >> p.second;
    for (int g : generationsNeeded(n, teacher, motif, questions)) cout << g << '\n';
    return 0;
}
