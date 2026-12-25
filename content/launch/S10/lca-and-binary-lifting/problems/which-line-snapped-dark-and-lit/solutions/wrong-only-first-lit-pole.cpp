#include <bits/stdc++.h>
using namespace std;

static int up[17][40005];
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

// darks[t] and lits[t] are the poles of report t. Return one count per report.
vector<int> suspectLines(int n, const vector<int>& parent, const vector<vector<int>>& darks, const vector<vector<int>>& lits) {
    levels = 1;
    while ((1 << levels) <= n) levels++;
    up[0][1] = 1;
    for (int i = 2; i <= n; i++) {
        up[0][i] = parent[i];
        depthOf[i] = depthOf[parent[i]] + 1;
    }
    for (int k = 1; k < levels; k++)
        for (int i = 1; i <= n; i++) up[k][i] = up[k - 1][up[k - 1][i]];
    vector<int> answers;
    for (size_t t = 0; t < darks.size(); t++) {
        int top = darks[t][0];
        for (int pole : darks[t]) {
            top = meet(top, pole);  // viz: dark
        }
        int safe = 0;
        for (int pole : vector<int>(lits[t].begin(), lits[t].begin() + std::min<size_t>(1, lits[t].size()))) {
            safe = std::max(safe, depthOf[meet(top, pole)]);  // viz: lit
        }
        answers.push_back(depthOf[top] - safe);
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
    vector<vector<int>> darks(q), lits(q);
    for (int t = 0; t < q; t++) {
        int k, m;
        cin >> k >> m;
        darks[t].resize(k);
        lits[t].resize(m);
        for (int& pole : darks[t]) cin >> pole;
        for (int& pole : lits[t]) cin >> pole;
    }
    for (int total : suspectLines(n, parent, darks, lits)) cout << total << '\n';
    return 0;
}
