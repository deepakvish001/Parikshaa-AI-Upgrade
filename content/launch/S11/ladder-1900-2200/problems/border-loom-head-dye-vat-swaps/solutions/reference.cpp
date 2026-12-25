#include <bits/stdc++.h>
using namespace std;

struct Order {
    int kind, l, r;
    string last;
};

static const char* NAMES[6] = {"RGB", "RBG", "GRB", "GBR", "BRG", "BGR"};

struct Node {
    unsigned char f[6][8];
    int tag;
};

static vector<Node> tree;
static int after6[6][6], states;

static void pull(int v) {
    for (int p = 0; p < 6; p++)
        for (int x = 0; x < states; x++) tree[v].f[p][x] = tree[2 * v + 1].f[p][tree[2 * v].f[p][x]];
}

static void paint(int v, int p) {
    Node old = tree[v];
    for (int i = 0; i < 6; i++) memcpy(tree[v].f[i], old.f[after6[i][p]], 8);
    tree[v].tag = after6[p][old.tag];
}

static void push(int v) {
    if (tree[v].tag) {
        paint(2 * v, tree[v].tag);
        paint(2 * v + 1, tree[v].tag);
        tree[v].tag = 0;
    }
}

static void update(int v, int lo, int hi, int l, int r, int p) {
    if (r < lo || hi < l) return;
    if (l <= lo && hi <= r) {
        paint(v, p);
        return;
    }
    push(v);
    int mid = (lo + hi) / 2;
    update(2 * v, lo, mid, l, r, p);
    update(2 * v + 1, mid + 1, hi, l, r, p);
    pull(v);
}

static int walk(int v, int lo, int hi, int l, int r, int x) {
    if (r < lo || hi < l) return x;
    if (l <= lo && hi <= r) return tree[v].f[0][x];
    push(v);
    int mid = (lo + hi) / 2;
    x = walk(2 * v, lo, mid, l, r, x);
    return walk(2 * v + 1, mid + 1, hi, l, r, x);
}
// table[x] holds the next state on R, G and B. Return the answers of the orders of kind 2.
vector<int> runHead(const vector<array<int, 3>>& table, const string& border, const vector<Order>& orders) {
    int perm[6][3];
    for (int p = 0; p < 6; p++)
        for (int c = 0; c < 3; c++) perm[p][c] = string("RGB").find(NAMES[p][c]);
    for (int a = 0; a < 6; a++)
        for (int b = 0; b < 6; b++)
            for (int p = 0; p < 6; p++) {
                bool ok = true;
                for (int c = 0; c < 3; c++) ok = ok && perm[p][c] == perm[a][perm[b][c]];
                if (ok) after6[a][b] = p;
            }
    states = table.size();
    int n = border.size();
    tree.assign(4 * n, Node{});
    function<void(int, int, int)> build = [&](int v, int lo, int hi) {
        if (lo == hi) {
            int c = string("RGB").find(border[lo]);
            for (int p = 0; p < 6; p++)
                for (int x = 0; x < states; x++) tree[v].f[p][x] = table[x][perm[p][c]];
            return;
        }
        int mid = (lo + hi) / 2;
        build(2 * v, lo, mid);
        build(2 * v + 1, mid + 1, hi);
        pull(v);
    };
    build(1, 0, n - 1);
    vector<int> answers;
    for (const Order& o : orders) {
        int l = o.l - 1, r = o.r - 1;  // viz: order
        if (o.kind == 1) {
            int p = 0;
            while (o.last != NAMES[p]) p++;
            update(1, 0, n - 1, l, r, p);
        } else {
            answers.push_back(walk(1, 0, n - 1, l, r, stoi(o.last)));
        }
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q, s;
    cin >> n >> q >> s;
    vector<array<int, 3>> table(s);
    for (auto& row : table) cin >> row[0] >> row[1] >> row[2];
    string border;
    cin >> border;
    vector<Order> orders(q);
    for (auto& o : orders) cin >> o.kind >> o.l >> o.r >> o.last;
    for (int x : runHead(table, border, orders)) cout << x << '\n';
    return 0;
}
