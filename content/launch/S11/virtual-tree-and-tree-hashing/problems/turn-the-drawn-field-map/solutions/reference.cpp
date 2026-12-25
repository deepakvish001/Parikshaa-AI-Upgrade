#include <bits/stdc++.h>
using namespace std;

static int leastTurn(const vector<int>& ring) {
    int i = 0, j = 1, k = 0, m = ring.size();
    while (i < m && j < m && k < m) {
        int a = ring[(i + k) % m], b = ring[(j + k) % m];
        if (a == b) {
            k++;
            continue;
        }
        if (a > b) i += k + 1;
        else j += k + 1;
        if (i == j) j++;
        k = 0;
    }
    return m ? std::min(i, j) : 0;
}

static vector<int> names(int n, const vector<vector<int>>& adj, map<vector<int>, int>& known) {
    vector<int> left(n + 1), layer, found;
    for (int v = 1; v <= n; v++) {
        left[v] = adj[v].size();
        if (left[v] <= 1) layer.push_back(v);
    }
    int remain = n;
    while (remain > 2) {
        remain -= layer.size();
        vector<int> following;
        for (int v : layer)
            for (int u : adj[v])
                if (--left[u] == 1) following.push_back(u);
        layer = following;
    }
    for (int root : layer) {
        vector<int> above(n + 1, 0), order = {root}, name(n + 1, 0);
        for (int i = 0; i < (int)order.size(); i++) {
            int v = order[i];
            for (int u : adj[v])
                if (u != above[v]) above[u] = v, order.push_back(u);
        }
        for (int i = n - 1; i > 0; i--) {
            int v = order[i], d = adj[v].size();
            int at = find(adj[v].begin(), adj[v].end(), above[v]) - adj[v].begin();
            vector<int> kids;
            for (int s = 1; s < d; s++) kids.push_back(name[adj[v][(at + s) % d]]);
            name[v] = known.emplace(kids, known.size()).first->second;
        }
        vector<int> ring, code = {-1};
        for (int u : adj[root]) ring.push_back(name[u]);
        int turn = leastTurn(ring), m = ring.size();
        for (int s = 0; s < m; s++) code.push_back(ring[(turn + s) % m]);
        found.push_back(known.emplace(code, known.size()).first->second);  // viz: root
    }
    return found;
}

bool sameDrawing(int n, const vector<vector<int>>& first, const vector<vector<int>>& second) {
    map<vector<int>, int> known;
    vector<int> one = names(n, first, known);
    vector<int> two = names(n, second, known);
    return *min_element(one.begin(), one.end()) == *min_element(two.begin(), two.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        vector<vector<int>> first(n + 1), second(n + 1);
        for (auto* adj : {&first, &second})
            for (int v = 1; v <= n; v++) {
                int d;
                cin >> d;
                (*adj)[v].resize(d);
                for (int& u : (*adj)[v]) cin >> u;
            }
        cout << (sameDrawing(n, first, second) ? "YES" : "NO") << '\n';
    }
    return 0;
}
