#include <bits/stdc++.h>
using namespace std;

struct Block {
    long long top = 0, second = -1, first = 0, last = 0, big = 0, rest = 0;
    int changes = 0;
};

struct Road {
    int size = 1;
    vector<Block> b;

    explicit Road(const vector<long long>& limit) {
        while (size < (int)limit.size()) size *= 2;
        b.assign(2 * size, Block());
        for (size_t i = 0; i < limit.size(); i++) b[size + i].top = b[size + i].first = b[size + i].last = limit[i];
        for (int x = size - 1; x > 0; x--) pull(x);
    }
    void pull(int x) {
        const Block &p = b[2 * x], &q = b[2 * x + 1];
        Block& u = b[x];
        u.first = p.first;
        u.last = q.last;
        u.changes = p.changes + q.changes + (p.last != q.first);
        u.top = max(p.top, q.top);
        u.second = max(p.top == u.top ? p.second : p.top, q.top == u.top ? q.second : q.top);
    }
    void apply(int x, long long big, long long rest) {
        Block& u = b[x];
        u.first += u.first == u.top ? big : rest;
        u.last += u.last == u.top ? big : rest;
        u.top += big;
        if (u.second >= 0) u.second += rest;
        u.big += big;
        u.rest += rest;
    }
    void push(int x) {
        long long best = max(b[2 * x].top, b[2 * x + 1].top);
        for (int c = 2 * x; c <= 2 * x + 1; c++) apply(c, b[c].top == best ? b[x].big : b[x].rest, b[x].rest);
        b[x].big = b[x].rest = 0;
    }
    void cap(int x, int lo, int hi, int l, int r, long long value) {
        if (r < lo || hi < l || b[x].top <= value) return;
        if (l <= lo && hi <= r && b[x].second <= value) {
            apply(x, value - b[x].top, 0);
            return;
        }
        push(x);
        int mid = (lo + hi) / 2;
        cap(2 * x, lo, mid, l, r, value);
        cap(2 * x + 1, mid + 1, hi, l, r, value);
        pull(x);
    }
    void lift(int x, int lo, int hi, int l, int r, long long value) {
        if (r < lo || hi < l) return;
        if (l <= lo && hi <= r) {
            apply(x, value, value);
            return;
        }
        push(x);
        int mid = (lo + hi) / 2;
        lift(2 * x, lo, mid, l, r, value);
        lift(2 * x + 1, mid + 1, hi, l, r, value);
        pull(x);
    }
    // Walks the range from left to right; before is the limit just before the block, or -1.
    int ask(int x, int lo, int hi, int l, int r, long long& before) {
        if (r < lo || hi < l) return 0;
        if (l <= lo && hi <= r) {
            int boards = b[x].changes + (b[x].first != before);
            before = b[x].last;
            return boards;
        }
        push(x);
        int mid = (lo + hi) / 2;
        int left = ask(2 * x, lo, mid, l, r, before);
        return left + ask(2 * x + 1, mid + 1, hi, l, r, before);
    }
};

// Each step is {1, l, r, x}, {2, l, r, v} or {3, l, r}. Return the answers in order.
vector<int> speedBoards(int n, const vector<long long>& limit, const vector<vector<long long>>& steps) {
    (void)n;
    Road road(limit);
    vector<int> out;
    for (const auto& step : steps) {
        int kind = step[0], l = step[1], r = step[2];  // viz: step
        if (kind == 1) {
            road.cap(1, 1, road.size, l, r, step[3]);
        } else if (kind == 2) {
            road.lift(1, 1, road.size, l, r, step[3]);
        } else {
            long long before = -1;
            out.push_back(road.ask(1, 1, road.size, l, r, before));
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, g, q;
    cin >> k >> g >> q;
    int n = k * g;
    vector<long long> limit(n);
    for (int i = 0; i < n; i++) {
        if (i % g == 0) cin >> limit[i];
        else limit[i] = limit[i - 1];
    }
    vector<vector<long long>> steps(q);
    for (auto& e : steps) {
        int kind;
        cin >> kind;
        e.assign(kind == 3 ? 3 : 4, kind);
        for (size_t i = 1; i < e.size(); i++) cin >> e[i];
    }
    for (int a : speedBoards(n, limit, steps)) cout << a << '\n';
    return 0;
}
