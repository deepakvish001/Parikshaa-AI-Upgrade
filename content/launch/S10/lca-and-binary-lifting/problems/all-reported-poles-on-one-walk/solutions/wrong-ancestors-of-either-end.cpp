#include <bits/stdc++.h>
using namespace std;

static int up[17][40005];
static int depthOf[40005];
static int levels;

static int distBetween(int a, int b) {
    int total = depthOf[a] + depthOf[b];
    if (depthOf[a] < depthOf[b]) swap(a, b);
    int d = depthOf[a] - depthOf[b];
    for (int k = 0; k < levels; k++)
        if (d >> k & 1) a = up[k][a];
    if (a != b) {
        for (int k = levels - 1; k >= 0; k--)
            if (up[k][a] != up[k][b]) {
                a = up[k][a];
                b = up[k][b];
            }
        a = up[0][a];
    }
    return total - 2 * depthOf[a];
}

// lists[t] holds the poles of list t. Return one bool per list.
vector<bool> onOneRoute(int n, const vector<int>& parent, const vector<vector<int>>& lists) {
    levels = 1;
    while ((1 << levels) <= n) levels++;
    up[0][1] = 1;
    for (int i = 2; i <= n; i++) {
        up[0][i] = parent[i];
        depthOf[i] = depthOf[parent[i]] + 1;
    }
    for (int k = 1; k < levels; k++)
        for (int i = 1; i <= n; i++) up[k][i] = up[k - 1][up[k - 1][i]];
    vector<bool> answers;
    for (const vector<int>& poles : lists) {
        int a = poles[0];
        for (int x : poles)
            if (depthOf[x] > depthOf[a]) a = x;
        int b = a, length = 0;
        for (int x : poles) {
            int away = distBetween(a, x);
            if (away > length) {
                length = away;
                b = x;
            }
        }
        bool good = true;
        for (int x : poles) {
            bool onA = distBetween(a, x) == depthOf[a] - depthOf[x], onB = distBetween(b, x) == depthOf[b] - depthOf[x];
            if (!onA && !onB) good = false;  // viz: check
        }
        answers.push_back(good);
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
    vector<vector<int>> lists(q);
    for (auto& poles : lists) {
        int k;
        cin >> k;
        poles.resize(k);
        for (int& x : poles) cin >> x;
    }
    for (bool good : onOneRoute(n, parent, lists)) cout << (good ? "YES" : "NO") << '\n';
    return 0;
}
