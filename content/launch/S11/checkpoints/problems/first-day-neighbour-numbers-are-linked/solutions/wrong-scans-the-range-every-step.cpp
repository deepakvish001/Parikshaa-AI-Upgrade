#include <bits/stdc++.h>
using namespace std;

struct Node {
    int left, right, len, pre, suf, best;
};
static vector<Node> tree;
static Node joined(const Node& a, const Node& b) {
    Node c;
    c.left = c.right = 0;
    c.len = a.len + b.len;
    c.pre = a.pre == a.len ? a.len + b.pre : a.pre;
    c.suf = b.suf == b.len ? b.len + a.suf : b.suf;
    c.best = max({a.best, b.best, a.suf + b.pre});
    return c;
}
static int build(int l, int r) {
    int node = tree.size();
    tree.push_back({0, 0, r - l + 1, 0, 0, 0});
    if (l < r) {
        int mid = (l + r) / 2;
        int a = build(l, mid);
        int b = build(mid + 1, r);
        tree[node].left = a;
        tree[node].right = b;
    }
    return node;
}
// a new version with place `at` switched on
static int switchOn(int old, int l, int r, int at) {
    int node = tree.size();
    tree.push_back(tree[old]);
    if (l == r) {
        tree[node].pre = tree[node].suf = tree[node].best = 1;
        return node;
    }
    int mid = (l + r) / 2;
    int a = tree[old].left, b = tree[old].right;
    if (at <= mid) a = switchOn(a, l, mid, at);
    else b = switchOn(b, mid + 1, r, at);
    Node c = joined(tree[a], tree[b]);
    c.left = a;
    c.right = b;
    tree[node] = c;
    return node;
}
static void collect(int node, int l, int r, int a, int b, Node& seen) {
    if (b < l || r < a) return;
    if (a <= l && r <= b) {
        seen = joined(seen, tree[node]);
        return;
    }
    int mid = (l + r) / 2;
    collect(tree[node].left, l, mid, a, b, seen);
    collect(tree[node].right, mid + 1, r, a, b, seen);
}
// tunnels[i] = (a, b) opens on day i + 1. questions: (l, r, k). Return one day for each question.
vector<int> firstDays(int n, const vector<pair<int, int>>& tunnels, const vector<array<int, 3>>& questions) {
    vector<int> parent(n + 1), size(n + 1, 1), when(n + 1, 0);
    for (int i = 0; i <= n; i++) parent[i] = i;
    for (int day = 1; day <= (int)tunnels.size(); day++) {
        int a = tunnels[day - 1].first, b = tunnels[day - 1].second;
        while (parent[a] != a) a = parent[a];
        while (parent[b] != b) b = parent[b];
        if (a == b) continue;
        if (size[a] < size[b]) swap(a, b);
        parent[b] = a;
        when[b] = day;
        size[a] += size[b];
    }
    vector<pair<int, int>> pairs;
    for (int i = 1; i < n; i++) {
        int x = i, y = i + 1, latest = 0;
        while (x != y && (parent[x] != x || parent[y] != y)) {
            if (parent[x] == x || (parent[y] != y && when[y] < when[x])) swap(x, y);
            latest = max(latest, when[x]);
            x = parent[x];
        }
        if (x == y) pairs.push_back({latest, i});  // viz: pair
    }
    sort(pairs.begin(), pairs.end());
    tree.clear();
    tree.reserve(2000000);
    vector<int> roots = {build(1, n - 1)};
    for (auto& p : pairs) roots.push_back(switchOn(roots.back(), 1, n - 1, p.second));
    vector<int> answers;
    for (auto& a : questions) {
        int l = a[0], r = a[1], need = a[2] - 1;
        if (need == 0) {
            answers.push_back(0);
            continue;
        }
        int low = 1, high = pairs.size() + 1;
        while (low < high) {
            int middle = (low + high) / 2;
            int limit = pairs[middle - 1].first, run = 0, longest = 0;
            vector<int> day(n, INT_MAX);
            for (auto& p : pairs) day[p.second] = p.first;
            for (int i = l; i < r; i++) {
                run = day[i] <= limit ? run + 1 : 0;
                longest = max(longest, run);
            }
            if (longest >= need) high = middle;
            else low = middle + 1;
        }
        answers.push_back(low <= (int)pairs.size() ? pairs[low - 1].first : -1);  // viz: ask
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<pair<int, int>> tunnels(m);
    for (auto& e : tunnels) cin >> e.first >> e.second;
    vector<array<int, 3>> questions(q);
    for (auto& a : questions) cin >> a[0] >> a[1] >> a[2];
    vector<int> answers = firstDays(n, tunnels, questions);
    for (size_t i = 0; i < answers.size(); i++) cout << (i ? " " : "") << answers[i];
    cout << '\n';
    return 0;
}
