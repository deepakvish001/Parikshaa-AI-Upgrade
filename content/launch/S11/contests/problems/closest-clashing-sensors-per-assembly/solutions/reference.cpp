#include <bits/stdc++.h>
using namespace std;

struct Node {
    int left, right, low;
};
static Node t[2000000];
int used = 0;
const int NONE = 1000000000;

void insert(int& id, int lo, int hi, int pos, int d) {
    if (!id) {
        id = ++used;
        t[id] = {0, 0, NONE};
    }
    t[id].low = std::min(t[id].low, d);
    if (lo == hi) return;
    int mid = (lo + hi) / 2;
    if (pos <= mid) insert(t[id].left, lo, mid, pos, d);
    else insert(t[id].right, mid + 1, hi, pos, d);
}

int lowest(int id, int lo, int hi, int from, int to) {
    if (!id || to < lo || hi < from) return NONE;
    if (from <= lo && hi <= to) return t[id].low;
    int mid = (lo + hi) / 2;
    return std::min(lowest(t[id].left, lo, mid, from, to), lowest(t[id].right, mid + 1, hi, from, to));
}

int join(int a, int b) {
    if (!a || !b) return a + b;
    t[a].low = std::min(t[a].low, t[b].low);
    t[a].left = join(t[a].left, t[b].left);
    t[a].right = join(t[a].right, t[b].right);
    return a;
}

// f[1..n] are the frequencies and parent[2..n] the parents. Return the values of modules 1..n.
vector<int> closestClash(int n, int k, const vector<int>& f, const vector<int>& parent) {
    vector<int> vals(f.begin() + 1, f.end());
    sort(vals.begin(), vals.end());
    vals.erase(unique(vals.begin(), vals.end()), vals.end());
    int size = vals.size();
    vector<int> depth(n + 1, 0), rankOf(n + 1), from(n + 1), to(n + 1);
    for (int v = 2; v <= n; v++) depth[v] = depth[parent[v]] + 1;
    for (int v = 1; v <= n; v++) {
        long long code = f[v];
        rankOf[v] = lower_bound(vals.begin(), vals.end(), f[v]) - vals.begin();
        from[v] = lower_bound(vals.begin(), vals.end(), code - k) - vals.begin();
        to[v] = upper_bound(vals.begin(), vals.end(), code + k) - vals.begin() - 1;
    }
    vector<int> best(n + 1, NONE), root(n + 1, 0);
    vector<vector<int>> items(n + 1);
    for (int v = n; v >= 1; v--) {
        int own = lowest(root[v], 0, size - 1, from[v], to[v]);
        if (own < NONE) best[v] = std::min(best[v], own - depth[v]);
        insert(root[v], 0, size - 1, rankOf[v], depth[v]);
        items[v].push_back(v);
        int p = parent[v];
        if (!p) continue;
        if (items[p].size() < items[v].size()) {
            swap(items[p], items[v]);
            swap(root[p], root[v]);
        }
        int value = std::min(best[p], best[v]);
        for (int x : items[v]) {
            int other = lowest(root[p], 0, size - 1, from[x], to[x]);
            if (other < NONE) value = std::min(value, depth[x] + other - 2 * depth[p]);
        }
        best[p] = value;  // viz: merge
        root[p] = join(root[p], root[v]);
        items[p].insert(items[p].end(), items[v].begin(), items[v].end());
        vector<int>().swap(items[v]);
    }
    vector<int> answer;
    for (int v = 1; v <= n; v++) answer.push_back(best[v] < NONE ? best[v] : -1);
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> f(n + 1, 0), parent(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> f[i];
    for (int i = 2; i <= n; i++) cin >> parent[i];
    vector<int> answer = closestClash(n, k, f, parent);
    for (int i = 0; i < n; i++) cout << answer[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
