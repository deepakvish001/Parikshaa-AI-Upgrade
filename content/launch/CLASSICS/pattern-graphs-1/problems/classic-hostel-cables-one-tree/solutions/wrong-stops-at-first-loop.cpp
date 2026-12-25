#include <bits/stdc++.h>
using namespace std;

int findRoom(vector<int>& parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

// links holds {u, v} pairs. Return "TREE", "LOOP", "APART" or "BOTH".
string checkWiring(int n, const vector<pair<int, int>>& links) {
    vector<int> parent(n + 1);
    for (int i = 0; i <= n; i++) parent[i] = i;
    int groups = n;
    bool loop = false;
    for (auto [u, v] : links) {
        int a = findRoom(parent, u), b = findRoom(parent, v);
        if (a == b) {
            return "LOOP";
        } else {
            parent[a] = b;  // viz: join
            groups--;
        }
    }
    if (loop) return groups > 1 ? "BOTH" : "LOOP";
    return groups > 1 ? "APART" : "TREE";
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> links(m);
    for (auto& [u, v] : links) cin >> u >> v;
    cout << checkWiring(n, links) << '\n';
    return 0;
}
