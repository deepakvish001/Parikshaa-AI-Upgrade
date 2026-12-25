#include <bits/stdc++.h>
using namespace std;

int root(vector<int>& parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

// events[i] is {t, x, y}; y is 0 for types 3 and 4. Return {size, groups} per type 4.
vector<pair<int, int>> groupLedger(int n, const vector<array<int, 3>>& events) {
    vector<int> parent(n + 1), members(n + 1, 1), node(n + 1);
    iota(parent.begin(), parent.end(), 0);
    iota(node.begin(), node.end(), 0);
    int groups = n;
    vector<pair<int, int>> answers;
    auto fresh = [&](int count) {
        parent.push_back((int)parent.size());
        members.push_back(count);
        return (int)parent.size() - 1;
    };
    for (auto [t, x, y] : events) {
        int a = root(parent, node[x]);
        if (t == 1) {
            int b = root(parent, node[y]);
            if (a != b) {
                if (members[a] < members[b]) swap(a, b);
                parent[b] = a;
                members[a] += members[b];
                groups--;
            }
        } else if (t == 2) {
            int b = root(parent, node[y]);
            if (a != b) {
                members[a]--;
                if (members[a] == 0) groups--;
                node[x] = fresh(0);
                parent[node[x]] = b;
                members[b]++;
            }
        } else if (t == 3) {
            if (members[a] > 1) {
                members[a]--;
                node[x] = fresh(1);
                groups++;
            }
        } else {
            answers.push_back({members[a], groups});
        }
        a = root(parent, node[x]);  // viz: event
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<array<int, 3>> events(q);
    for (auto& e : events) {
        cin >> e[0] >> e[1];
        e[2] = 0;
        if (e[0] <= 2) cin >> e[2];
    }
    for (auto [size, groups] : groupLedger(n, events)) cout << size << ' ' << groups << '\n';
    return 0;
}
