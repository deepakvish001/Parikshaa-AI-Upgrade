#include <bits/stdc++.h>
using namespace std;

struct Event {
    int half;
    double ratio;
    int kind;
    long long change;
};

static pair<int, double> angleKey(long long x, long long y) {
    if (y == 0) return {x > 0 ? 0 : 1, -1e300};
    return {y > 0 ? 0 : 1, -double(x) / double(y)};
}
long long bestSwing(long long a, long long b, const vector<long long>& xs, const vector<long long>& ys, const vector<long long>& ws) {
    auto limit = angleKey(a, b);
    vector<Event> events;
    long long total = 0;
    for (size_t i = 0; i < xs.size(); i++) {
        long long x = xs[i], y = ys[i], w = ws[i];
        auto own = angleKey(x, y);
        auto back = angleKey(x * a + y * b, y * a - x * b);
        events.push_back({back.first, back.second, 0, w});
        events.push_back({own.first, own.second, 1, -w});
        if (own < limit) total += w;
    }
    sort(events.begin(), events.end(), [](const Event& p, const Event& q) {
        return tie(p.half, p.ratio, p.kind) < tie(q.half, q.ratio, q.kind);
    });
    long long best = max(0LL, total);
    for (size_t i = 0; i < events.size(); i++) {
        total += events[i].change;  // viz: event
        if (events[i].kind == 0 && (i + 1 == events.size() || events[i + 1].half != events[i].half || events[i + 1].ratio != events[i].ratio || events[i + 1].kind != events[i].kind)) {
            best = max(best, total);  // viz: record
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long a, b;
    cin >> n >> a >> b;
    vector<long long> xs(n), ys(n), ws(n);
    for (int i = 0; i < n; i++) cin >> xs[i] >> ys[i] >> ws[i];
    cout << bestSwing(a, b, xs, ys, ws) << '\n';
    return 0;
}
