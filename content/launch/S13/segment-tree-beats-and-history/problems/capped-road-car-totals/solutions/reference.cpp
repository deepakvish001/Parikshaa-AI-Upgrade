#include <bits/stdc++.h>
using namespace std;

struct Change {
    long long flow = 0, debt = 0;
};

struct Block {
    long long top = 0, second = -1, many = 1, width = 1, total = 0, debt = 0;
    Change big, rest;  // waiting additions for the largest group and for the others
};

struct Road {
    int size = 1;
    vector<Block> b;

    explicit Road(const vector<int>& flow) {
        while (size < (int)flow.size()) size *= 2;
        b.assign(2 * size, Block());
        for (size_t i = 0; i < flow.size(); i++) b[size + i].top = b[size + i].total = flow[i];
        for (int x = size - 1; x > 0; x--) {
            b[x].width = 2 * b[2 * x].width;
            pull(x);
        }
    }
    void pull(int x) {
        const Block &p = b[2 * x], &q = b[2 * x + 1];
        Block& u = b[x];
        u.total = p.total + q.total;
        u.debt = p.debt + q.debt;
        u.top = max(p.top, q.top);
        u.many = (p.top == u.top ? p.many : 0) + (q.top == u.top ? q.many : 0);
        u.second = max(p.top == u.top ? p.second : p.top, q.top == u.top ? q.second : q.top);
    }
    void apply(int x, const Change& big, const Change& rest) {
        Block& u = b[x];
        long long others = u.width - u.many;
        u.total += big.flow * u.many + rest.flow * others;
        u.debt += big.debt * u.many + rest.debt * others;
        u.top += big.flow;
        if (others > 0) u.second += rest.flow;
        u.big.flow += big.flow;
        u.big.debt += big.debt;
        u.rest.flow += rest.flow;
        u.rest.debt += rest.debt;
    }
    void push(int x) {
        long long best = max(b[2 * x].top, b[2 * x + 1].top);
        for (int c = 2 * x; c <= 2 * x + 1; c++) apply(c, b[c].top == best ? b[x].big : b[x].rest, b[x].rest);
        b[x].big = b[x].rest = Change();
    }
    void cap(int x, int lo, int hi, int l, int r, long long limit, long long t) {
        if (r < lo || hi < l || b[x].top <= limit) return;
        if (l <= lo && hi <= r && b[x].second < limit) {
            long long drop = limit - b[x].top;
            apply(x, {drop, drop * t}, {0, 0});
            return;
        }
        push(x);
        int mid = (lo + hi) / 2;
        cap(2 * x, lo, mid, l, r, limit, t);
        cap(2 * x + 1, mid + 1, hi, l, r, limit, t);
        pull(x);
    }
    void grow(int x, int lo, int hi, int l, int r, const Change& c) {
        if (r < lo || hi < l) return;
        if (l <= lo && hi <= r) {
            apply(x, c, c);
            return;
        }
        push(x);
        int mid = (lo + hi) / 2;
        grow(2 * x, lo, mid, l, r, c);
        grow(2 * x + 1, mid + 1, hi, l, r, c);
        pull(x);
    }
    long long ask(int x, int lo, int hi, int l, int r, long long t) {
        if (r < lo || hi < l) return 0;
        if (l <= lo && hi <= r) return b[x].total * t - b[x].debt;
        push(x);
        int mid = (lo + hi) / 2;
        return ask(2 * x, lo, mid, l, r, t) + ask(2 * x + 1, mid + 1, hi, l, r, t);
    }
};

// Each event is {1, t, l, r, x}, {2, t, l, r, v} or {3, t, l, r}. Return the answers in order.
vector<long long> carTotals(int n, const vector<int>& flow, const vector<vector<int>>& events) {
    (void)n;
    Road road(flow);
    vector<long long> out;
    for (const auto& event : events) {
        int kind = event[0], t = event[1], l = event[2], r = event[3];  // viz: event
        if (kind == 1) road.cap(1, 1, road.size, l, r, event[4], t);
        else if (kind == 2) road.grow(1, 1, road.size, l, r, {event[4], (long long)event[4] * t});
        else out.push_back(road.ask(1, 1, road.size, l, r, t));
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, g, q;
    cin >> k >> g >> q;
    int n = k * g;
    vector<int> flow(n);
    for (int i = 0; i < n; i++) {
        if (i % g == 0) cin >> flow[i];
        else flow[i] = flow[i - 1];
    }
    vector<vector<int>> events(q);
    for (auto& e : events) {
        int kind;
        cin >> kind;
        e.assign(kind == 3 ? 4 : 5, kind);
        for (size_t i = 1; i < e.size(); i++) cin >> e[i];
    }
    for (long long a : carTotals(n, flow, events)) cout << a << '\n';
    return 0;
}
