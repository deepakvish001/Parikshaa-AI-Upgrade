#include <bits/stdc++.h>
using namespace std;

struct Part {
    int placed = 0, first = 0, second = 0;
};

static void receive(Part& node, int count, int depth, int R) {
    if (depth == R) {
        node.placed += count + 1;
        return;
    }
    node.placed += count;
    if (depth + 1 > node.first) {
        node.second = node.first;
        node.first = depth + 1;
    } else if (depth + 1 > node.second) {
        node.second = depth + 1;
    }
}

// Return n answers, for the exchange at tower 1, 2, ..., n.
vector<int> repeaterCounts(int n, int R, const vector<pair<int, int>>& links) {
    vector<vector<int>> adj(n + 1);
    for (const auto& [u, v] : links) {
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    vector<int> parent(n + 1, 0), order = {1};
    for (size_t i = 0; i < order.size(); i++) {
        int u = order[i];
        for (int v : adj[u])
            if (v != parent[u]) {
                parent[v] = u;
                order.push_back(v);
            }
    }
    vector<Part> part(n + 1);
    for (int i = n - 1; i > 0; i--) {
        int u = order[i];
        receive(part[parent[u]], part[u].placed, part[u].first, R);  // viz: up
    }
    for (int u : order)
        for (int child : adj[u]) {
            if (child == parent[u]) continue;
            int own = part[child].first;
            int gave = part[child].placed + (own == R ? 1 : 0);
            int share = own == R ? 0 : own + 1;
            int rest = share == part[u].first ? part[u].second : part[u].first;
            if (rest == R) part[child].placed += part[u].placed - gave;
            else receive(part[child], part[u].placed - gave, rest, R);
        }
    vector<int> answers(n);
    for (int i = 1; i <= n; i++) answers[i - 1] = part[i].placed;
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, R;
    cin >> n >> R;
    vector<pair<int, int>> links(n - 1);
    for (auto& [u, v] : links) cin >> u >> v;
    vector<int> answers = repeaterCounts(n, R, links);
    for (int i = 0; i < n; i++) cout << answers[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
