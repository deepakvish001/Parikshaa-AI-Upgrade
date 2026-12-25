#include <bits/stdc++.h>
using namespace std;

struct Block {
    int top = -1, second = -1, step = 0;  // longest, second longest, gcd of differences below the longest
};

struct Signals {
    int size = 1;
    vector<Block> b;

    explicit Signals(const vector<int>& cycle) {
        while (size < (int)cycle.size()) size *= 2;
        b.assign(2 * size, Block());
        for (size_t i = 0; i < cycle.size(); i++) b[size + i].top = cycle[i];
        for (int x = size - 1; x > 0; x--) pull(x);
    }
    void add(Block& u, int c) {
        if (c < 0 || c == u.top) return;
        if (u.second >= 0) u.step = __gcd(u.step, abs(c - u.second));
        u.second = max(u.second, c);
    }
    void pull(int x) {
        const Block &p = b[2 * x], &q = b[2 * x + 1];
        Block u;
        u.top = max(p.top, q.top);
        u.step = __gcd(p.step, q.step);
        for (int c : {p.top, p.second, q.top}) add(u, c);
        if (p.top == q.top) u.second = max(u.second, q.second);
        else add(u, q.second);
        b[x] = u;
    }
    void push(int x) {
        for (int c = 2 * x; c <= 2 * x + 1; c++) b[c].top = min(b[c].top, b[x].top);
    }
    void cut(int x, int lo, int hi, int l, int r, int limit) {
        if (r < lo || hi < l || b[x].top <= limit) return;
        if (l <= lo && hi <= r && b[x].second < limit) {
            b[x].top = limit;
            return;
        }
        push(x);
        int mid = (lo + hi) / 2;
        cut(2 * x, lo, mid, l, r, limit);
        cut(2 * x + 1, mid + 1, hi, l, r, limit);
        pull(x);
    }
    void replace(int x, int lo, int hi, int p, int c) {
        if (lo == hi) {
            b[x].top = c;
            return;
        }
        push(x);
        int mid = (lo + hi) / 2;
        if (p <= mid) replace(2 * x, lo, mid, p, c);
        else replace(2 * x + 1, mid + 1, hi, p, c);
        pull(x);
    }
    int ask(int x, int lo, int hi, int l, int r, int d) {
        if (r < lo || hi < l) return 0;
        if (l <= lo && hi <= r) {
            int tick = b[x].top + d;
            if (b[x].second >= 0) tick = __gcd(__gcd(tick, b[x].second + d), b[x].step);
            return tick;
        }
        push(x);
        int mid = (lo + hi) / 2;
        return __gcd(ask(2 * x, lo, mid, l, r, d), ask(2 * x + 1, mid + 1, hi, l, r, d));
    }
};

// Each order is {1, l, r, x}, {2, p, c} or {3, l, r, d}. Return the answers in order.
vector<int> commonTicks(int n, const vector<int>& cycle, const vector<vector<int>>& orders) {
    (void)n;
    Signals tree(cycle);
    vector<int> out;
    for (const auto& order : orders) {
        int kind = order[0];  // viz: order
        if (kind == 1) tree.cut(1, 1, tree.size, order[1], order[2], order[3]);
        else if (kind == 2) tree.replace(1, 1, tree.size, order[1], order[2]);
        else out.push_back(tree.ask(1, 1, tree.size, order[1], order[2], order[3]));
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, q;
    cin >> n >> k >> q;
    vector<int> cycle(n);
    for (int i = 0; i < n; i++) {
        if (i < k) cin >> cycle[i];
        else cycle[i] = cycle[i - k];
    }
    vector<vector<int>> orders(q);
    for (auto& e : orders) {
        int kind;
        cin >> kind;
        e.assign(kind == 2 ? 3 : 4, kind);
        for (size_t i = 1; i < e.size(); i++) cin >> e[i];
    }
    for (int a : commonTicks(n, cycle, orders)) cout << a << '\n';
    return 0;
}
