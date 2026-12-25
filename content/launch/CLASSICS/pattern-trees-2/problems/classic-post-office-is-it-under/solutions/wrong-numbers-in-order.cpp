#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, q;
    cin >> n >> q;
    vector<int> parent(n + 1, 0), size(n + 1, 1), enter(n + 1, 0), freeAt(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int i = n; i >= 2; i--) size[parent[i]] += size[i];
    enter[1] = 1;
    freeAt[1] = 2;
    for (int i = 2; i <= n; i++) {
        enter[i] = freeAt[parent[i]];
        freeAt[parent[i]] += size[i];
        freeAt[i] = enter[i] + 1;
    }
    while (q--) {
        int u, v;
        cin >> u >> v;
        cout << (enter[u] <= enter[v] && enter[v] < enter[u] + size[u] ? "YES\n" : "NO\n");
    }
    return 0;
}
