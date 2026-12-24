#include <bits/stdc++.h>
using namespace std;

int root(vector<int>& parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

// cables[i] is {a, b}, falls holds the fallen towers in order. Return n numbers.
vector<int> lostAfter(int n, const vector<pair<int, int>>& cables, const vector<int>& falls) {
    vector<vector<int>> near(n + 1), members(n + 1);
    for (auto [a, b] : cables) {
        near[a].push_back(b);
        near[b].push_back(a);
    }
    vector<int> parent(n + 1), answer(n + 1, 0);
    vector<char> standing(n + 1, 0), gone(n + 1, 0);
    for (int t = 0; t <= n; t++) {
        parent[t] = t;
        members[t] = {t};
    }
    auto stand = [&](int tower, int when) {
        standing[tower] = 1;
        for (int other : near[tower]) {
            if (!standing[other]) continue;
            int a = root(parent, tower), b = root(parent, other);
            if (a == b) continue;
            int control = root(parent, 1);
            if (a == control || b == control) {
                for (int t : members[a == control ? b : a]) answer[t] = when;
            }
            if (members[a].size() < members[b].size()) swap(a, b);
            parent[b] = a;
            members[a].insert(members[a].end(), members[b].begin(), members[b].end());
            members[b].clear();
        }
    };
    for (int t : falls) gone[t] = 1;
    answer[1] = -1;
    for (int t = 1; t <= n; t++) {
        if (!gone[t]) stand(t, -1);
    }
    for (int k = (int)falls.size(); k >= 1; k--) {
        int tower = falls[k - 1];
        stand(tower, k);  // viz: undo
    }
    return vector<int>(answer.begin() + 1, answer.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, d;
    cin >> n >> m >> d;
    vector<pair<int, int>> cables(m);
    for (auto& c : cables) cin >> c.first >> c.second;
    vector<int> falls(d);
    for (int& t : falls) cin >> t;
    for (int x : lostAfter(n, cables, falls)) cout << x << ' ';
    cout << '\n';
    return 0;
}
