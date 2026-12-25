#include <bits/stdc++.h>
using namespace std;

struct Company {
    vector<int> ups, downs;
};

// Return {rides, island}, or an empty vector if the friends cannot meet.
vector<int> meetPoint(int n, const vector<Company>& companies, int s, int t) {
    int total = n + 1 + companies.size();
    vector<vector<int>> adj(total);
    for (size_t i = 0; i < companies.size(); i++) {
        for (int u : companies[i].ups) adj[u].push_back(n + 1 + i);
        adj[n + 1 + i] = companies[i].downs;
    }
    auto search = [&](int start) {
        vector<int> d(total, -1), queue = {start};
        d[start] = 0;
        for (size_t h = 0; h < queue.size(); h++) {
            int u = queue[h];
            for (int v : adj[u])
                if (d[v] < 0) {
                    d[v] = d[u] + 1;  // viz: reach
                    queue.push_back(v);
                }
        }
        return d;
    };
    vector<int> a = search(s), b = search(t), best;
    for (int v = 1; v <= n; v++)
        if (a[v] >= 0 && b[v] >= 0) {
            int worst = max(a[v], b[v]) / 2, sum = a[v] + b[v];
            static int least;
            if (best.empty() || sum < least) least = sum, best = {worst, v};
        }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, s, t;
    cin >> n >> m >> s >> t;
    vector<Company> companies(m);
    for (auto& one : companies) {
        int p, q;
        cin >> p >> q;
        one.ups.resize(p);
        one.downs.resize(q);
        for (int& u : one.ups) cin >> u;
        for (int& v : one.downs) cin >> v;
    }
    vector<int> answer = meetPoint(n, companies, s, t);
    if (answer.empty()) cout << -1 << '\n';
    else cout << answer[0] << ' ' << answer[1] << '\n';
    return 0;
}
