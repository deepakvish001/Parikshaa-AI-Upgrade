#include <bits/stdc++.h>
using namespace std;

// now: string of 0 and 1. rules: pairs of wishes, at least one true. Return the levers to move.
vector<int> smallestChange(int n, const string& now, const vector<pair<int, int>>& rules) {
    vector<vector<int>> forces(n);
    vector<pair<int, int>> pairs;
    for (auto [u, v] : rules) {
        int a = abs(u) - 1, b = abs(v) - 1;
        bool first = (u > 0) == (now[a] == '1');
        bool second = (v > 0) == (now[b] == '1');  // viz: rule
        if (first && second) pairs.push_back({a, b});
        else if (first) forces[a].push_back(b);
        else forces[b].push_back(a);
    }
    vector<int> index(n, 0), low(n, 0), group(n, -1), edge(n, 0), st, path;
    vector<vector<int>> members;
    int clock = 0;
    for (int root = 0; root < n; root++) {
        if (index[root]) continue;
        path.push_back(root);
        while (!path.empty()) {
            int x = path.back();
            if (!index[x]) {
                index[x] = low[x] = ++clock;
                st.push_back(x);
            }
            if (edge[x] < (int)forces[x].size()) {
                int y = forces[x][edge[x]++];
                if (!index[y]) path.push_back(y);
                else if (group[y] < 0) low[x] = std::min(low[x], index[y]);
                continue;
            }
            path.pop_back();
            if (!path.empty()) low[path.back()] = std::min(low[path.back()], low[x]);
            if (low[x] == index[x]) {
                vector<int> found;
                int y;
                do {
                    y = st.back();
                    st.pop_back();
                    group[y] = members.size();
                    found.push_back(y);
                } while (y != x);
                sort(found.begin(), found.end());
                members.push_back(found);
            }
        }
    }
    vector<char> usable(members.size(), 1);
    for (int x = 0; x < n; x++)
        for (int y : forces[x])
            if (group[x] != group[y]) usable[group[x]] = 0;
    for (auto [a, b] : pairs)
        if (group[a] == group[b]) usable[group[a]] = 0;
    int best = -1;
    for (int g = 0; g < (int)members.size(); g++) {
        if (!usable[g]) continue;
        if (best < 0 || members[g].size() < members[best].size() ||
            (members[g].size() == members[best].size() && members[g][0] < members[best][0]))
            best = g;
    }
    vector<int> out;
    if (best >= 0)
        for (int x : members[best]) out.push_back(x + 1);
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    string now;
    cin >> n >> m >> now;
    vector<pair<int, int>> rules(m);
    for (auto& r : rules) cin >> r.first >> r.second;
    vector<int> levers = smallestChange(n, now, rules);
    cout << levers.size() << '\n';
    for (size_t i = 0; i < levers.size(); i++) cout << (i ? " " : "") << levers[i];
    if (!levers.empty()) cout << '\n';
    return 0;
}
