#include <bits/stdc++.h>
using namespace std;

static bool augment(int x, const vector<vector<int>>& later, vector<int>& match, vector<char>& used) {
    for (int y : later[x]) {
        if (used[y]) continue;
        used[y] = 1;
        if (!match[y] || augment(match[y], later, match, used)) {
            match[y] = x;
            return true;
        }
    }
    return false;
}

// rules[i] = {a, b}. Return the costumes of a largest group, in increasing order.
vector<int> largestGroup(int n, const vector<pair<int, int>>& rules) {
    vector<vector<int>> after(n + 1), later(n + 1);
    for (auto [a, b] : rules) after[a].push_back(b);
    for (int start = 1; start <= n; start++) {
        vector<char> seen(n + 1, 0);
        seen[start] = 1;
        vector<int> q = {start};
        for (size_t h = 0; h < q.size(); h++)
            for (int y : after[q[h]])
                if (!seen[y]) seen[y] = 1, q.push_back(y);
        later[start].assign(q.begin() + 1, q.end());
    }
    vector<int> match(n + 1, 0);
    for (int x = 1; x <= n; x++) {
        vector<char> used(n + 1, 0);
        augment(x, later, match, used);  // viz: grow
    }
    vector<char> matched(n + 1, 0), leftDone(n + 1, 0), rightDone(n + 1, 0);
    for (int y = 1; y <= n; y++) matched[match[y]] = 1;
    vector<int> q;
    for (int x = 1; x <= n; x++)
        if (!matched[x]) leftDone[x] = 1, q.push_back(x);
    for (size_t h = 0; h < q.size(); h++)
        for (int y : later[q[h]])
            if (!rightDone[y]) {
                rightDone[y] = 1;
                int z = match[y];
                if (z && !leftDone[z]) leftDone[z] = 1, q.push_back(z);
            }
    vector<int> group;
    for (int v = 1; v <= n; v++)
        if (leftDone[v] && !rightDone[v]) group.push_back(v);
    return group;
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> rules(m);
    for (auto& [a, b] : rules) cin >> a >> b;
    vector<int> group = largestGroup(n, rules);
    cout << group.size() << '\n';
    for (size_t i = 0; i < group.size(); i++) cout << (i ? " " : "") << group[i];
    cout << '\n';
    return 0;
}
