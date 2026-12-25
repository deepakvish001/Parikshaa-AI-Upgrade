#include <bits/stdc++.h>
using namespace std;

static void addAt(vector<int>& tree, int i, int v) {
    for (; i < (int)tree.size(); i += i & -i) tree[i] += v;
}
// a[0] is hour 1; queries holds {l, r}. Return one count for each question.
vector<int> steadyCallers(const vector<int>& a, const vector<pair<int, int>>& queries) {
    int n = a.size();
    vector<int> tree(n + 1, 0), last(n + 1, 0), before(n + 1, 0), low(n + 1, 0), out(queries.size());
    vector<vector<int>> ending(n + 1);
    for (int k = 0; k < (int)queries.size(); k++) ending[queries[k].second].push_back(k);
    for (int r = 1; r <= n; r++) {
        int c = a[r - 1], p = last[c];
        if (p) {
            addAt(tree, low[c] + 1, -1);
            addAt(tree, p + 1, 1);
            {
                static int first[40005];
                if (!before[c]) first[c] = r - p;
                else if (r - p != first[c]) low[c] = before[c];
            }
        }
        addAt(tree, low[c] + 1, 1);
        addAt(tree, r + 1, -1);  // viz: call
        before[c] = p;
        last[c] = r;
        for (int k : ending[r]) {
            int total = 0;
            for (int i = queries[k].first; i > 0; i &= i - 1) total += tree[i];
            out[k] = total;
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    vector<pair<int, int>> queries(q);
    for (auto& p : queries) cin >> p.first >> p.second;
    for (int x : steadyCallers(a, queries)) cout << x << '\n';
    return 0;
}
