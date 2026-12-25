#include <bits/stdc++.h>
using namespace std;

static int up[17][40005], low[17][40005];
static int depthOf[40005];
static int levels;

static int meet(int a, int b) {
    if (depthOf[a] < depthOf[b]) swap(a, b);
    int d = depthOf[a] - depthOf[b];
    for (int k = 0; k < levels; k++)
        if (d >> k & 1) a = up[k][a];
    if (a == b) return a;
    for (int k = levels - 1; k >= 0; k--)
        if (up[k][a] != up[k][b]) {
            a = up[k][a];
            b = up[k][b];
        }
    return up[0][a];
}

static int weakest(int x, int steps) {
    int best = 1000000000;
    for (int k = 0; k < levels; k++)
        if (steps >> k & 1) {
            best = std::min(best, low[k][x]);
            x = up[k][x];
        }
    return best;
}

// rating[i] belongs to the line above pole i. Each request is {u, v, w}. Return one pole per request.
vector<int> stopPole(int n, const vector<int>& parent, const vector<int>& rating, const vector<array<int, 3>>& requests) {
    levels = 1;
    while ((1 << levels) <= n) levels++;
    up[0][1] = 1;
    low[0][1] = 1000000000;
    for (int i = 2; i <= n; i++) {
        up[0][i] = parent[i];
        low[0][i] = rating[i];
        depthOf[i] = depthOf[parent[i]] + 1;
    }
    for (int k = 1; k < levels; k++)
        for (int i = 1; i <= n; i++) {
            up[k][i] = up[k - 1][up[k - 1][i]];
            low[k][i] = std::min(low[k - 1][i], low[k - 1][up[k - 1][i]]);
        }
    vector<int> answers;
    for (auto [u, v, w] : requests) {
        int top = meet(u, v);
        int x = u;
        for (int k = levels - 1; k >= 0; k--) {
            if (depthOf[x] - (1 << k) >= depthOf[top] && low[k][x] >= w) {
                x = up[k][x];  // viz: climb
            }
        }
        if (x != top) {
            answers.push_back(x);
            continue;
        }
        int need = depthOf[v] - depthOf[top];
        if (weakest(v, need) >= w) {
            answers.push_back(v);  // viz: clean
            continue;
        }
        int y = v;
        for (int k = levels - 1; k >= 0; k--)
            if (depthOf[y] - (1 << k) >= depthOf[top] && weakest(y, 1 << k) >= w) y = up[k][y];
        need = 0;
        for (int k = levels - 1; k >= 0; k--)
            if ((1 << k) < need) {
                y = up[k][y];
                need -= 1 << k;
            }
        answers.push_back(parent[y]);  // viz: down
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> parent(n + 1, 0), rating(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int i = 2; i <= n; i++) cin >> rating[i];
    vector<array<int, 3>> requests(q);
    for (auto& request : requests) cin >> request[0] >> request[1] >> request[2];
    for (int pole : stopPole(n, parent, rating, requests)) cout << pole << '\n';
    return 0;
}
