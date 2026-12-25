#include <bits/stdc++.h>
using namespace std;

static int up[17][40005], best[17][40005], hop[17][40005];
static int depthOf[40005], topOf[40005];

static int higher(int a, int b) {
    return topOf[b] < topOf[a] ? b : a;
}

// range[i] is the range of pole i. Each request is {u, v}. Return one number per request.
vector<int> fewestHops(int n, const vector<int>& parent, const vector<int>& range, const vector<pair<int, int>>& requests) {
    int levels = 1;
    while ((1 << levels) <= n) levels++;
    for (int i = 1; i <= n; i++) {
        up[0][i] = i == 1 ? 1 : parent[i];
        depthOf[i] = i == 1 ? 0 : depthOf[parent[i]] + 1;
        topOf[i] = std::max(0, depthOf[i] - range[i]);
        best[0][i] = i;
    }
    for (int k = 1; k < levels; k++)
        for (int i = 1; i <= n; i++) {
            up[k][i] = up[k - 1][up[k - 1][i]];
            best[k][i] = higher(best[k - 1][i], best[k - 1][up[k - 1][i]]);
        }
    for (int i = 1; i <= n; i++) {
        int x = i, chosen = i;
        int count = std::min(range[i], depthOf[i]) + 1;
        for (int k = 0; k < levels; k++)
            if (count >> k & 1) {
                chosen = higher(chosen, best[k][x]);
                x = up[k][x];
            }
        chosen = i;
        for (int s = 0; s < std::min(range[i], depthOf[i]); s++) chosen = up[0][chosen];
        hop[0][i] = chosen;
    }
    for (int k = 1; k < levels; k++)
        for (int i = 1; i <= n; i++) hop[k][i] = hop[k - 1][hop[k - 1][i]];
    vector<int> answers;
    for (auto [u, v] : requests) {
        int goal = depthOf[v];
        if (u == v) {
            answers.push_back(0);
            continue;
        }
        if (topOf[u] <= goal) {
            answers.push_back(1);  // viz: direct
            continue;
        }
        int x = u, done = 0;
        for (int k = levels - 1; k >= 0; k--) {
            int y = hop[k][x];
            if (topOf[y] > goal) {
                x = y, done += 1 << k;  // viz: jump
            }
        }
        answers.push_back(topOf[hop[0][x]] <= goal ? done + 2 : -1);  // viz: finish
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> parent(n + 1, 0), range(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int i = 1; i <= n; i++) cin >> range[i];
    vector<pair<int, int>> requests(q);
    for (auto& [u, v] : requests) cin >> u >> v;
    for (int sends : fewestHops(n, parent, range, requests)) cout << sends << '\n';
    return 0;
}
