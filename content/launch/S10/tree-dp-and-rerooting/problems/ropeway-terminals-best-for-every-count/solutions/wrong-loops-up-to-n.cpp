#include <bits/stdc++.h>
using namespace std;

// Track i joins u[i] and v[i]; a[i] for one terminal end, b[i] for two. Return n + 1 numbers.
vector<long long> terminalEarnings(int n, const vector<int>& u, const vector<int>& v, const vector<int>& a, const vector<int>& b) {
    vector<vector<pair<int, int>>> adj(n + 1);
    for (int i = 0; i < n - 1; i++) {
        adj[u[i]].push_back({v[i], i});
        adj[v[i]].push_back({u[i], i});
    }
    vector<int> parent(n + 1, 0), edge(n + 1, 0), order = {1};
    for (int at = 0; at < (int)order.size(); at++) {
        int x = order[at];
        for (auto [y, i] : adj[x])
            if (y != parent[x]) {
                parent[y] = x;
                edge[y] = i;
                order.push_back(y);
            }
    }
    const long long none = -1000000000000000000LL;
    vector<vector<long long>> off(n + 1, {0, none}), on(n + 1, {none, 0});
    for (int at = n - 1; at >= 1; at--) {
        int c = order[at], p = parent[c];
        long long one = a[edge[c]], two = b[edge[c]];
        int m = off[c].size(), h = off[p].size();
        vector<long long> belowOff(m), belowOn(m);
        for (int j = 0; j < m; j++) {
            belowOff[j] = max(off[c][j], on[c][j] + one);  // viz: child
            belowOn[j] = max(off[c][j] + one, on[c][j] + two);
        }
        vector<long long> newOff(n + 1, none), newOn(n + 1, none);
        for (int i = 0; i <= n; i++)
            for (int j = 0; i + j <= n; j++) {
                long long po = i < h ? off[p][i] : none, pn = i < h ? on[p][i] : none;
                long long co = j < m ? belowOff[j] : none, cn = j < m ? belowOn[j] : none;
                newOff[i + j] = max(newOff[i + j], po + co);
                newOn[i + j] = max(newOn[i + j], pn + cn);
            }
        newOff.resize(h + m - 1);
        newOn.resize(h + m - 1);
        off[p] = newOff, on[p] = newOn;  // viz: join
        vector<long long>().swap(off[c]);
        vector<long long>().swap(on[c]);
    }
    vector<long long> answer(n + 1);
    for (int k = 0; k <= n; k++) answer[k] = max(off[1][k], on[1][k]);
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> u(n - 1), v(n - 1), a(n - 1), b(n - 1);
    for (int i = 0; i < n - 1; i++) cin >> u[i] >> v[i] >> a[i] >> b[i];
    vector<long long> answer = terminalEarnings(n, u, v, a, b);
    for (int k = 0; k <= n; k++) cout << answer[k] << (k == n ? '\n' : ' ');
    return 0;
}
