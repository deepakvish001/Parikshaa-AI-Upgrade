#include <bits/stdc++.h>
using namespace std;

bool has(const vector<int>& list, int x) {
    return find(list.begin(), list.end(), x) != list.end();
}

// everybody linked to root without a and b, near ones first
vector<int> reach(const vector<vector<int>>& rivals, int root, int a, int b) {
    vector<char> seen(rivals.size(), 0);
    if (a >= 0) seen[a] = 1;
    if (b >= 0) seen[b] = 1;
    seen[root] = 1;
    vector<int> order = {root};
    for (size_t i = 0; i < order.size(); i++) {
        for (int w : rivals[order[i]]) {
            if (!seen[w]) {
                seen[w] = 1;
                order.push_back(w);
            }
        }
    }
    return order;
}

void dress(const vector<int>& order, const vector<vector<int>>& rivals, const vector<vector<int>>& shirts,
           vector<int>& wear) {
    for (int v : order) {
        for (int c : shirts[v]) {
            bool used = false;
            for (int w : rivals[v]) used |= wear[w] == c;
            if (!used) {
                wear[v] = c;  // viz: dress
                break;
            }
        }
    }
}

// rivals[i] and shirts[i] are lists, members count from 0. Return the colours, or {} if there is no way.
vector<int> pickShirts(int n, const vector<vector<int>>& rivals, const vector<vector<int>>& shirts) {
    vector<int> wear(n, 0);
    if (n > 2) {
        vector<vector<int>> left = shirts;
        set<pair<int, int>> line;
        for (int v = 0; v < n; v++) line.insert({(int)left[v].size(), v});
        while (!line.empty()) {
            int v = line.begin()->second;
            line.erase(line.begin());
            if (left[v].empty()) return {};
            wear[v] = left[v][0];
            for (int w : rivals[v]) {
                auto it = find(left[w].begin(), left[w].end(), wear[v]);
                if (wear[w] || it == left[w].end()) continue;
                line.erase({(int)left[w].size(), w});
                left[w].erase(it);
                line.insert({(int)left[w].size(), w});
            }
        }
        return wear;
    }
    auto inward = [&](vector<int> order) {
        reverse(order.begin(), order.end());
        dress(order, rivals, shirts, wear);
        return wear;
    };
    for (int v = 0; v < n; v++) {
        if (shirts[v].size() > rivals[v].size()) return inward(reach(rivals, v, -1, -1));
    }
    for (int u = 0; u < n; u++) {
        for (int v : rivals[u]) {
            for (int c : shirts[u]) {
                if (has(shirts[v], c)) continue;
                wear[u] = c;
                return inward(reach(rivals, v, u, -1));
            }
        }
    }

    // all sets are the same, and everybody has the same number of rivals
    if ((int)rivals[0].size() == n - 1) return {};
    if (rivals[0].size() == 2) {
        if (n % 2 == 1) return {};
        dress(reach(rivals, 0, -1, -1), rivals, shirts, wear);
        return wear;
    }
    int root = -1, far = -1;
    for (int r : rivals[0]) {
        for (int u : rivals[r]) {
            if (u != 0 && !has(rivals[0], u)) root = r, far = u;
        }
    }
    vector<int> order = reach(rivals, root, 0, far);
    if ((int)order.size() == n - 2) {
        wear[0] = wear[far] = shirts[0][0];
        return inward(order);
    }
    for (int y : rivals[0]) {
        for (int z : rivals[0]) {
            if (y >= z || has(rivals[y], z)) continue;
            order = reach(rivals, 0, y, z);
            if ((int)order.size() == n - 2) {
                wear[y] = wear[z] = shirts[0][0];
                return inward(order);
            }
        }
    }
    return {};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> rivals(n), shirts(n);
    for (int i = 0; i < m; i++) {
        int x, y;
        cin >> x >> y;
        rivals[x - 1].push_back(y - 1);
        rivals[y - 1].push_back(x - 1);
    }
    for (auto& own : shirts) {
        int s;
        cin >> s;
        own.resize(s);
        for (int& c : own) cin >> c;
    }
    vector<int> wear = pickShirts(n, rivals, shirts);
    if (wear.empty()) wear.push_back(-1);
    string out;
    for (int c : wear) out += to_string(c) + " ";
    cout << out << '\n';
    return 0;
}
