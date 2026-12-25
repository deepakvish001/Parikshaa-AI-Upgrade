#include <bits/stdc++.h>
using namespace std;

struct Node {
    int l, r, num;
};
static Node T[950005];
static int used = 1;
static const int TOP = 1000000000, LOG = 15;

static int add(int old, int lo, int hi, int value) {
    int node = used++;
    T[node] = T[old];
    T[node].num++;
    if (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (value <= mid) T[node].l = add(T[old].l, lo, mid, value);
        else T[node].r = add(T[old].r, mid + 1, hi, value);
    }
    return node;
}

static void collect(int x, int y, int z, int w, int lo, int hi, int need, vector<int>& found) {
    if (T[x].num + T[y].num - T[z].num - T[w].num <= need) return;
    if (lo == hi) {
        found.push_back(lo);
        return;
    }
    int mid = lo + (hi - lo) / 2;
    collect(T[x].l, T[y].l, T[z].l, T[w].l, lo, mid, need, found);
    collect(T[x].r, T[y].r, T[z].r, T[w].r, mid + 1, hi, need, found);
}
// c[1..n] codes, p[2..n] parents; question i is u[i], v[i], k[i]. Return the codes of every question.
vector<vector<int>> crowdedCodes(int n, const vector<int>& c, const vector<int>& p, int q, const vector<int>& u,
                                 const vector<int>& v, const vector<int>& k) {
    used = 1;
    vector<int> root(n + 1, 0), depth(n + 1, 0);
    vector<array<int, LOG>> up(n + 1);
    up[0].fill(1);
    for (int i = 1; i <= n; i++) {
        up[i][0] = p[i] ? p[i] : 1;
        for (int bit = 1; bit < LOG; bit++) up[i][bit] = up[up[i][bit - 1]][bit - 1];
        depth[i] = depth[p[i]] + 1;
        root[i] = add(root[p[i]], 1, TOP, c[i]);
    }
    vector<vector<int>> answers;
    for (int i = 0; i < q; i++) {
        int a = u[i], b = v[i];
        if (depth[a] < depth[b]) swap(a, b);
        for (int bit = 0; bit < LOG; bit++)
            if ((depth[a] - depth[b]) >> bit & 1) a = up[a][bit];
        for (int bit = LOG - 1; bit >= 0; bit--)
            if (up[a][bit] != up[b][bit]) a = up[a][bit], b = up[b][bit];
        int m = a == b ? a : up[a][0];
        int size = depth[u[i]] + depth[v[i]] - 2 * depth[m] + 1;
        vector<int> found;
        collect(root[u[i]], root[v[i]], root[m], root[p[m]], 1, TOP, size / k[i], found);
        if (found.size() > 1) found.resize(1);
        answers.push_back(found);  // viz: route
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> c(n + 1, 0), p(n + 1, 0), u(q), v(q), k(q);
    for (int i = 1; i <= n; i++) cin >> c[i];
    for (int i = 2; i <= n; i++) cin >> p[i];
    for (int i = 0; i < q; i++) cin >> u[i] >> v[i] >> k[i];
    for (auto& found : crowdedCodes(n, c, p, q, u, v, k)) {
        cout << found.size();
        for (int code : found) cout << ' ' << code;
        cout << '\n';
    }
    return 0;
}
