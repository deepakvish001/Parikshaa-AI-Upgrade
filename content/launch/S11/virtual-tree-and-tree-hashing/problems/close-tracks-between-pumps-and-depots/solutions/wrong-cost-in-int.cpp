#include <bits/stdc++.h>
using namespace std;

struct Farm {
    static const int L = 15;
    vector<int> dep, tin;
    vector<long long> dist;
    vector<array<int, L>> up, mn;
    Farm(int n, const vector<array<int, 3>>& tracks) : dep(n + 1), tin(n + 1), dist(n + 1), up(n + 1), mn(n + 1) {
        vector<vector<pair<int, int>>> adj(n + 1);
        for (auto& t : tracks) {
            adj[t[0]].push_back({t[1], t[2]});
            adj[t[1]].push_back({t[0], t[2]});
        }
        up[1][0] = 1;
        mn[1][0] = 1000000000;
        vector<int> stack = {1}, order;
        while (!stack.empty()) {
            int v = stack.back();
            stack.pop_back();
            tin[v] = order.size();
            order.push_back(v);
            for (auto [u, w] : adj[v]) {
                if (u == up[v][0]) continue;
                up[u][0] = v;
                mn[u][0] = w;
                dep[u] = dep[v] + 1;
                dist[u] = dist[v] + w;
                stack.push_back(u);
            }
        }
        for (int j = 1; j < L; j++)
            for (int v : order) {
                int half = up[v][j - 1];
                up[v][j] = up[half][j - 1];
                mn[v][j] = std::min(mn[v][j - 1], mn[half][j - 1]);
            }
    }
    int lca(int a, int b) const {
        if (dep[a] < dep[b]) swap(a, b);
        for (int j = 0; j < L; j++)
            if ((dep[a] - dep[b]) >> j & 1) a = up[a][j];
        if (a == b) return a;
        for (int j = L - 1; j >= 0; j--)
            if (up[a][j] != up[b][j]) a = up[a][j], b = up[b][j];
        return up[a][0];
    }
    int narrowest(int v, int top) const {
        int d = dep[v] - dep[top], best = 1000000000;
        for (int j = 0; j < L; j++)
            if (d >> j & 1) best = std::min(best, mn[v][j]), v = up[v][j];
        return best;
    }
    vector<int> small(const vector<int>& listed) const {
        auto early = [&](int a, int b) { return tin[a] < tin[b]; };
        vector<int> vs = listed;
        sort(vs.begin(), vs.end(), early);
        int k = vs.size();
        for (int i = 0; i + 1 < k; i++) vs.push_back(lca(vs[i], vs[i + 1]));
        sort(vs.begin(), vs.end(), early);
        vs.erase(unique(vs.begin(), vs.end()), vs.end());
        return vs;
    }
};

vector<long long> leastClosing(int n, const vector<array<int, 3>>& tracks, const vector<pair<vector<int>, vector<int>>>& queries) {
    Farm farm(n, tracks);
    const long long far = 1000000000000000LL;
    vector<long long> asPump(n + 1, 0), asDepot(n + 1, 0), answers;
    for (auto& [pumps, depots] : queries) {
        vector<int> listed = pumps;
        listed.insert(listed.end(), depots.begin(), depots.end());
        vector<int> vs = farm.small(listed);
        for (int v : pumps) asDepot[v] = far;
        for (int v : depots) asPump[v] = far;
        for (int i = (int)vs.size() - 1; i > 0; i--) {
            int v = vs[i], top = farm.lca(vs[i - 1], v);
            long long cut = farm.narrowest(v, top);
            asPump[top] += std::min(asPump[v], asDepot[v] + cut);
            asDepot[top] += std::min(asDepot[v], asPump[v] + cut);  // viz: join
            asPump[v] = asDepot[v] = 0;
        }
        answers.push_back((int)std::min(asPump[vs[0]], asDepot[vs[0]]));
        asPump[vs[0]] = asDepot[vs[0]] = 0;
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<array<int, 3>> tracks(n - 1);
    for (auto& t : tracks) cin >> t[0] >> t[1] >> t[2];
    vector<pair<vector<int>, vector<int>>> queries(q);
    for (auto& [pumps, depots] : queries) {
        int x, y;
        cin >> x >> y;
        pumps.resize(x);
        depots.resize(y);
        for (int& v : pumps) cin >> v;
        for (int& v : depots) cin >> v;
    }
    for (long long x : leastClosing(n, tracks, queries)) cout << x << '\n';
    return 0;
}
