#include <bits/stdc++.h>
using namespace std;

struct Block {
    int low = 0, atLow = 0, above = 0, add = 0;  // smallest count, sections at it, sections one above
    long long slow = 0, timeLow = 0, timeAbove = 0;
};

struct Flyover {
    int size = 1;
    vector<Block> b;

    explicit Flyover(int n) {
        while (size < n) size *= 2;
        b.assign(2 * size, Block());
        for (int i = 0; i < size; i++) {
            if (i < n) b[size + i].atLow = 1;
            else b[size + i].low = 1000000000;
        }
        for (int x = size - 1; x > 0; x--) pull(x);
    }
    void pull(int x) {
        const Block &p = b[2 * x], &q = b[2 * x + 1];
        Block& u = b[x];
        u.slow = p.slow + q.slow;
        u.low = min(p.low, q.low);
        u.atLow = u.above = 0;
        for (const Block* c : {&p, &q}) {
            if (c->low == u.low) u.atLow += c->atLow, u.above += c->above;
            else if (c->low == u.low + 1) u.above += c->atLow;
        }
    }
    void apply(int x, long long atLowTime, long long aboveTime, int change) {
        Block& u = b[x];
        u.slow += atLowTime * u.atLow + aboveTime * u.above;
        u.timeLow += atLowTime;
        u.timeAbove += aboveTime;
        u.low += change;
        u.add += change;
    }
    void push(int x) {
        Block& u = b[x];
        int least = min(b[2 * x].low, b[2 * x + 1].low);
        for (int c = 2 * x; c <= 2 * x + 1; c++) {
            int shift = b[c].low - least;
            if (shift == 0) apply(c, u.timeLow, u.timeAbove, u.add);
            else if (shift == 1) apply(c, 0, u.timeAbove, u.add);
            else apply(c, 0, 0, u.add);
        }
        u.timeLow = u.timeAbove = u.add = 0;
    }
    void pass(long long minutes) {
        if (b[1].low == 1) apply(1, minutes, 0, 0);
        else if (b[1].low == 0) apply(1, 0, minutes, 0);
    }
    void update(int x, int lo, int hi, int l, int r, int change) {
        if (r < lo || hi < l) return;
        if (l <= lo && hi <= r) {
            apply(x, 0, 0, change);
            return;
        }
        push(x);
        int mid = (lo + hi) / 2;
        update(2 * x, lo, mid, l, r, change);
        update(2 * x + 1, mid + 1, hi, l, r, change);
        pull(x);
    }
    long long ask(int x, int lo, int hi, int l, int r) {
        if (r < lo || hi < l) return 0;
        if (l <= lo && hi <= r) return b[x].slow;
        push(x);
        int mid = (lo + hi) / 2;
        return ask(2 * x, lo, mid, l, r) + ask(2 * x + 1, mid + 1, hi, l, r);
    }
};

// Each event is {1, t, l, r}, {2, t, k} or {3, t, l, r}. Return the answers in order.
vector<long long> slowMinutes(int n, const vector<vector<int>>& events) {
    Flyover road(n);
    vector<long long> out;
    int clock = 0;
    for (const auto& event : events) {
        road.pass(event[1] - clock);  // viz: event
        clock = event[1];
        if (event[0] == 1) {
            road.update(1, 1, road.size, event[2], event[3], 1);
        } else if (event[0] == 2) {
            const auto& team = events[event[2] - 1];
            road.update(1, 1, road.size, team[2], team[3], -1);
        } else {
            out.push_back(road.ask(1, 1, road.size, event[2], event[3]));
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<vector<int>> events(q);
    for (auto& e : events) {
        int kind;
        cin >> kind;
        e.assign(kind == 2 ? 3 : 4, kind);
        for (size_t i = 1; i < e.size(); i++) cin >> e[i];
    }
    for (long long a : slowMinutes(n, events)) cout << a << '\n';
    return 0;
}
