#include <bits/stdc++.h>
using namespace std;

static vector<int> par_, dep_, head_;
static int common_(int a, int b) {
    if (a == 0 || b == 0) return a + b;
    while (head_[a] != head_[b]) {
        if (dep_[head_[a]] > dep_[head_[b]]) a = par_[head_[a]];
        else b = par_[head_[b]];
    }
    return dep_[a] < dep_[b] ? a : b;
}
// parent[i] is the group around group i, for i = 2..n. Return one group per team.
vector<int> homeGroups(int n, const vector<int>& parent, const vector<vector<int>>& teams) {
    par_ = parent;
    dep_.assign(n + 1, 0);
    head_.assign(n + 1, 0);
    vector<int> size(n + 1, 1), heavy(n + 1, 0);
    for (int i = 2; i <= n; i++) dep_[i] = dep_[parent[i]] + 1;
    for (int i = n; i > 1; i--) {
        int p = parent[i];
        size[p] += size[i];
        if (heavy[p] == 0 || size[i] > size[heavy[p]]) heavy[p] = i;
    }
    for (int i = 1; i <= n; i++) head_[i] = (i > 1 && heavy[parent[i]] == i) ? head_[parent[i]] : i;
    vector<int> answers;
    for (const auto& team : teams) {
        int k = team.size();
        vector<int> after(k + 1, 0);
        for (int i = k - 1; i >= 0; i--) after[i] = common_(team[i], after[i + 1]);
        int before = 0, best = 0;
        for (int i = 0; i < k; i++) {
            int out = 0;
            for (int j = 1; j < k; j++) if (dep_[team[j]] < dep_[team[out]]) out = j;
            int group = 0;
            if (i == 0) for (int j = 0; j < k; j++) if (j != out) group = common_(group, team[j]);
            if (i > 0) group = best;
            if (best == 0 || dep_[group] > dep_[best] || (dep_[group] == dep_[best] && group < best)) {
                best = group;
            }
            before = common_(before, team[i]);  // viz: skip
        }
        answers.push_back(best);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> parent(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    vector<vector<int>> teams(q);
    for (auto& team : teams) {
        int k;
        cin >> k;
        team.resize(k);
        for (int& g : team) cin >> g;
    }
    for (int g : homeGroups(n, parent, teams)) cout << g << '\n';
    return 0;
}
