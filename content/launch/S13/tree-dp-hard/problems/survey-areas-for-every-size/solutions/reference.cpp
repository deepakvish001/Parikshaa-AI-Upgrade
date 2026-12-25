#include <bits/stdc++.h>
using namespace std;

// up[i] for i = 2..n. Return the n pairs {paid teams, size of the mouth area}.
vector<pair<int, int>> surveyAreas(int n, const vector<int>& up) {
    vector<int> sz(n + 1, 1), big(n + 1, 0), child(n + 1, 0), beside(n + 1, 0);
    sz[0] = 0;
    for (int v = n; v > 1; v--) {
        int p = up[v];
        sz[p] += sz[v];
        beside[v] = child[p];
        child[p] = v;
        if (sz[v] > sz[big[p]]) big[p] = v;
    }
    vector<vector<int>> off(n + 1), teams(n + 1);
    for (int top = n; top >= 1; top--) {
        if (top > 1 && big[up[top]] == top) continue;
        vector<int> chain = {top};
        while (big[chain.back()]) chain.push_back(big[chain.back()]);
        int m = sz[top], grown = 0;
        // For K up to grown, the carried number is grown + low[K].
        // due[t]: the first K to look at when grown reaches t, link[K]: the next one.
        vector<int> low(m + 1, 0), paid(m + 1, 0), due(m + 1, 0), link(m + 1, 0);
        for (int i = (int)chain.size() - 1; i >= 0; i--) {
            int v = chain[i], old = grown;
            grown = sz[v];
            for (int u = child[v]; u; u = beside[u]) {
                if (u == big[v]) continue;
                for (int k = 1; k <= sz[u]; k++) {
                    low[k] += off[u][k];
                    paid[k] += teams[u][k];
                }
                vector<int>().swap(off[u]);
                vector<int>().swap(teams[u]);
            }
            for (int t = old + 1; t <= grown && v > 1; t++) {
                link[t] = due[t];  // t itself closes now for the first time
                for (int k = t, after; k; k = after) {
                    after = link[k];
                    int at = k == t ? 0 : k - low[k];
                    if (at <= grown) {
                        paid[k]++;
                        low[k] = -grown;
                        at = grown + k;
                    }
                    if (at <= m) {
                        link[k] = due[at];
                        due[at] = k;
                    }
                }
            }
            grown = sz[v];  // viz: done
        }
        off[top] = move(low);
        teams[top] = move(paid);
    }
    vector<pair<int, int>> answer;
    for (int k = 1; k <= n; k++) answer.push_back({teams[1][k], off[1][k] + n});
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> up(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> up[i];
    for (auto [paid, mouth] : surveyAreas(n, up)) cout << paid << ' ' << mouth << '\n';
    return 0;
}
