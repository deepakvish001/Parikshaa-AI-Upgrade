#include <bits/stdc++.h>
using namespace std;

struct Event {
    int x, y;
    long long w;
};
struct Inspector {
    int l, r, s;
    long long need;
};

// Return the day of every inspector, or -1.
vector<int> reachDays(int n, const vector<Event>& events, const vector<Inspector>& inspectors) {
    int m = events.size(), q = inspectors.size();
    vector<long long> one(n + 2, 0), two(n + 2, 0);
    auto point = [&](int pos, long long u, long long v) {
        for (; pos <= n; pos += pos & -pos) {
            one[pos] += u;
            two[pos] += v;
        }
    };
    auto add = [&](const Event& e) {
        point(e.x, e.w, e.w * (e.x - 1));
        point(e.y + 1, -e.w, -e.w * e.y);
    };
    auto upto = [&](int i) {
        long long u = 0, v = 0;
        for (int pos = i; pos; pos &= pos - 1) {
            u += one[pos];
            v += two[pos];
        }
        return u * i - v;
    };
    vector<vector<int>> joins(m + 1);
    for (int j = 0; j < q; j++) joins[inspectors[j].s].push_back(j);
    vector<long long> target(q);
    for (int day = 1; day <= m; day++) {
        for (int j : joins[day]) target[j] = inspectors[j].need + upto(inspectors[j].r) - upto(inspectors[j].l - 1);
        add(events[day - 1]);
    }
    vector<int> lo(q), hi(q, m + 1);
    for (int j = 0; j < q; j++) lo[j] = inspectors[j].s;
    while (true) {
        vector<vector<int>> ask(m + 1);
        bool active = false;
        for (int j = 0; j < q; j++)
            if (lo[j] < hi[j]) {
                ask[(lo[j] + hi[j]) / 2].push_back(j);
                active = true;
            }
        if (!active) break;
        fill(one.begin(), one.end(), 0);
        fill(two.begin(), two.end(), 0);
        for (int day = 1; day <= m; day++) {
            add(events[day - 1]);
            for (int j : ask[day]) {
                if (upto(inspectors[j].r) - upto(inspectors[j].l - 1) >= target[j]) hi[j] = day;  // viz: test
                else lo[j] = day + 1;
            }
        }
    }
    for (int& d : lo)
        if (d > m) d = -1;
    return lo;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<Event> events(m);
    for (auto& e : events) cin >> e.x >> e.y >> e.w;
    vector<Inspector> inspectors(q);
    for (auto& k : inspectors) cin >> k.l >> k.r >> k.s >> k.need;
    for (int d : reachDays(n, events, inspectors)) cout << d << '\n';
    return 0;
}
