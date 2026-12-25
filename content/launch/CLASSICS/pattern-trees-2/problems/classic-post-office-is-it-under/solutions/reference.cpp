#include <bits/stdc++.h>
using namespace std;

// parent[i] is the parent of office i, for i = 2..n. Return 1 (yes) or 0 (no) for each (u, v).
vector<int> officeInside(int n, const vector<int>& parent, const vector<pair<int, int>>& queries) {
    vector<vector<int>> kids(n + 1);
    for (int i = 2; i <= n; i++) kids[parent[i]].push_back(i);
    vector<int> enter(n + 1, 0), leave(n + 1, 0), stack = {1};
    int clock = 0;
    while (!stack.empty()) {
        int x = stack.back();
        stack.pop_back();
        if (x > 0) {
            enter[x] = ++clock;  // viz: enter
            stack.push_back(-x);
            for (int c : kids[x]) stack.push_back(c);
        } else {
            leave[-x] = clock;
        }
    }
    vector<int> answers;
    for (auto [u, v] : queries) {
        answers.push_back(enter[u] <= enter[v] && enter[v] <= leave[u]);  // viz: ask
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
    vector<pair<int, int>> queries(q);
    for (auto& [u, v] : queries) cin >> u >> v;
    for (int a : officeInside(n, parent, queries)) cout << (a ? "YES\n" : "NO\n");
    return 0;
}
