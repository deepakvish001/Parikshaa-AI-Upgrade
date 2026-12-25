#include <bits/stdc++.h>
using namespace std;

static int up[17][40005];
static int depthOf[40005], sizeOf[40005], orderOf[40005], freeAt[40005];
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

// need[t] is m and lists[t] the complaint points of day t. Return one point per day.
vector<int> deepestSwitch(int n, const vector<int>& parent, const vector<int>& need, vector<vector<int>> lists) {
    levels = 1;
    while ((1 << levels) <= n) levels++;
    up[0][1] = 1;
    for (int i = 1; i <= n; i++) sizeOf[i] = 1;
    for (int i = 2; i <= n; i++) {
        up[0][i] = parent[i];
        depthOf[i] = depthOf[parent[i]] + 1;
    }
    for (int i = n; i >= 2; i--) sizeOf[parent[i]] += sizeOf[i];
    orderOf[1] = 0;
    freeAt[1] = 1;
    for (int i = 2; i <= n; i++) {
        orderOf[i] = freeAt[parent[i]];
        freeAt[parent[i]] += sizeOf[i];
        freeAt[i] = orderOf[i] + 1;
    }
    for (int k = 1; k < levels; k++)
        for (int i = 1; i <= n; i++) up[k][i] = up[k - 1][up[k - 1][i]];
    vector<int> answers;
    for (size_t t = 0; t < lists.size(); t++) {
        vector<int>& line = lists[t];
        int m = need[t];
        std::sort(line.begin(), line.end(), [](int a, int b) { return orderOf[a] < orderOf[b]; });  // viz: sort
        int best = 1;
        for (int i = 0; i + m <= (int)line.size(); i += m) {
            int top = meet(line[i], line[i + m - 1]);
            if (depthOf[top] > depthOf[best] || (depthOf[top] == depthOf[best] && top < best)) {
                best = top;  // viz: better
            }
        }
        answers.push_back(best);  // viz: end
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
    vector<int> need(q);
    vector<vector<int>> lists(q);
    for (int t = 0; t < q; t++) {
        int k;
        cin >> k >> need[t];
        lists[t].resize(k);
        for (int& x : lists[t]) cin >> x;
    }
    for (int point : deepestSwitch(n, parent, need, lists)) cout << point << '\n';
    return 0;
}
