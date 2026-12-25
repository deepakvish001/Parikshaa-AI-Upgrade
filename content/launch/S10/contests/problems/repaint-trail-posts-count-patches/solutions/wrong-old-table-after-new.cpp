#include <bits/stdc++.h>
using namespace std;

struct Node {
    int first, last, to[3], pairs[9];
};
static Node tree_[1 << 18];

static int code(char c) { return c == 'R' ? 0 : c == 'G' ? 1 : 2; }

static void paint(int v, const int* f) {
    Node& a = tree_[v];
    int moved[9] = {0};
    for (int x = 0; x < 3; x++)
        for (int y = 0; y < 3; y++) moved[f[x] * 3 + f[y]] += a.pairs[x * 3 + y];
    memcpy(a.pairs, moved, sizeof moved);
    a.first = f[a.first];
    a.last = f[a.last];
    int old[3] = {a.to[0], a.to[1], a.to[2]};
    for (int c = 0; c < 3; c++) a.to[c] = old[f[c]];
}

static void pull(int v) {
    Node &a = tree_[v], &l = tree_[2 * v], &r = tree_[2 * v + 1];
    for (int k = 0; k < 9; k++) a.pairs[k] = l.pairs[k] + r.pairs[k];
    a.pairs[l.last * 3 + r.first]++;
    a.first = l.first;
    a.last = r.last;
}

static void push(int v) {
    Node& a = tree_[v];
    if (a.to[0] == 0 && a.to[1] == 1 && a.to[2] == 2) return;
    paint(2 * v, a.to);
    paint(2 * v + 1, a.to);
    for (int c = 0; c < 3; c++) a.to[c] = c;
}

static void build(int v, int lo, int hi, const string& s) {
    for (int c = 0; c < 3; c++) tree_[v].to[c] = c;
    if (lo == hi) {
        tree_[v].first = tree_[v].last = code(s[lo - 1]);
        return;
    }
    int mid = (lo + hi) / 2;
    build(2 * v, lo, mid, s);
    build(2 * v + 1, mid + 1, hi, s);
    pull(v);
}

static void update(int v, int lo, int hi, int l, int r, const int* f) {
    if (r < lo || hi < l) return;
    if (l <= lo && hi <= r) {
        paint(v, f);
        return;
    }
    push(v);
    int mid = (lo + hi) / 2;
    update(2 * v, lo, mid, l, r, f);
    update(2 * v + 1, mid + 1, hi, l, r, f);
    pull(v);
}

static void query(int v, int lo, int hi, int l, int r, int& before, int& changes) {
    if (r < lo || hi < l) return;
    if (l <= lo && hi <= r) {
        const Node& a = tree_[v];
        for (int k = 0; k < 9; k++)
            if (k % 4 != 0) changes += a.pairs[k];
        if (before >= 0 && before != a.first) changes++;
        before = a.last;
        return;
    }
    push(v);
    int mid = (lo + hi) / 2;
    query(2 * v, lo, mid, l, r, before, changes);
    query(2 * v + 1, mid + 1, hi, l, r, before, changes);
}
struct Order {
    int kind, l, r;
    string table;
};

// Return the answers of the orders of kind 2.
vector<int> paintPatches(int n, const string& posts, const vector<Order>& orders) {
    build(1, 1, n, posts);
    vector<int> answers;
    for (const Order& o : orders) {
        if (o.kind == 1) {
            int f[3] = {code(o.table[0]), code(o.table[1]), code(o.table[2])};
            update(1, 1, n, o.l, o.r, f);  // viz: paint
        } else {
            int before = -1, changes = 0;
            query(1, 1, n, o.l, o.r, before, changes);
            answers.push_back(changes + 1);  // viz: ask
        }
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    string posts;
    cin >> n >> q >> posts;
    vector<Order> orders(q);
    for (auto& o : orders) {
        cin >> o.kind >> o.l >> o.r;
        if (o.kind == 1) cin >> o.table;
    }
    for (int a : paintPatches(n, posts, orders)) cout << a << '\n';
    return 0;
}
