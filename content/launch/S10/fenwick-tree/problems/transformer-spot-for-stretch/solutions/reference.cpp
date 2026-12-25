#include <bits/stdc++.h>
using namespace std;

struct Op {
    int type, a, b;
};

// place[i], load[i] belong to house i+1. Return {house, loss} for every message of type 2.
vector<pair<int, long long>> transformerSpots(int n, const vector<int>& place, const vector<int>& load, const vector<Op>& ops) {
    vector<long long> value(n + 1, 0), tw(n + 1, 0), tp(n + 1, 0);
    auto put = [&](int i, long long x) {
        long long dw = x - value[i], dp = dw * place[i - 1];
        value[i] = x;
        for (; i <= n; i += i & -i) {
            tw[i] += dw;
            tp[i] += dp;
        }
    };
    auto sums = [&](int i) {
        long long a = 0, b = 0;
        for (; i; i &= i - 1) {
            a += tw[i];
            b += tp[i];
        }
        return make_pair(a, b);
    };
    for (int i = 1; i <= n; i++) put(i, load[i - 1]);
    int top = 1;
    while (top * 2 <= n) top *= 2;
    vector<pair<int, long long>> out;
    for (const Op& op : ops) {
        if (op.type == 1) {
            put(op.a, op.b);
            continue;
        }
        auto [w0, p0] = sums(op.a - 1);
        auto [w1, p1] = sums(op.b);
        long long total = w1 - w0;
        if (total == 0) {
            out.push_back({op.a, 0});
            continue;
        }
        long long need = w0 + (total + 1) / 2;
        int at = 0;
        for (int step = top; step; step >>= 1) {
            if (at + step <= n && tw[at + step] < need) {  // viz: down
                at += step;
                need -= tw[at];
            }
        }
        int s = at + 1;
        auto [wm, pm] = sums(s);
        long long x = place[s - 1];
        long long loss = x * (wm - w0) - (pm - p0) + (p1 - pm) - x * (w1 - wm);
        out.push_back({s, loss});  // viz: found
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> place(n), load(n);
    for (int& v : place) cin >> v;
    for (int& v : load) cin >> v;
    vector<Op> ops(q);
    for (auto& op : ops) cin >> op.type >> op.a >> op.b;
    for (auto& [s, loss] : transformerSpots(n, place, load, ops)) cout << s << ' ' << loss << '\n';
    return 0;
}
