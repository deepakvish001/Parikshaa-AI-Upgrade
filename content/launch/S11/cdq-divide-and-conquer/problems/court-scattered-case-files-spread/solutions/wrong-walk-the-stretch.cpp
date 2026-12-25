#include <bits/stdc++.h>
using namespace std;

// A gap between two neighbouring files of a case (ask = -1), or a question about places x..y.
struct Event { int x, y, w, ask; };

struct Offline {
    vector<Event> events;
    vector<long long> answers;
    vector<int> tree;
    // ids: the events lo..hi-1, ordered by left end (larger first, gaps before questions).
    void solve(int lo, int hi, const vector<int>& ids) {
        if (hi - lo < 2) return;
        int mid = (lo + hi) / 2, size = tree.size();
        vector<int> left, right, put;
        for (int i : ids) {
            const Event& e = events[i];
            if (i < mid) {
                left.push_back(i);
                if (e.ask < 0) {
                    put.push_back(e.y);
                    for (int x = e.y; x < size; x += x & -x) tree[x] += e.w;
                }
            } else {
                right.push_back(i);
                if (e.ask >= 0) {
                    long long total = 0;
                    for (int r = e.y; r; r &= r - 1) total += tree[r];
                    answers[e.ask] += total;
                }
            }
        }
        for (int y : put)
            for (int x = y; x < size; x += x & -x) tree[x] = 0;
        solve(lo, mid, left);
        solve(mid, hi, right);
    }

    void run(int n) {
        tree.assign(n + 1, 0);
        vector<vector<int>> gaps(n + 1), asks(n + 1);
        for (int i = 0; i < (int)events.size(); i++) (events[i].ask < 0 ? gaps : asks)[events[i].x].push_back(i);
        vector<int> order;
        for (int x = n; x > 0; x--) {
            order.insert(order.end(), gaps[x].begin(), gaps[x].end());
            order.insert(order.end(), asks[x].begin(), asks[x].end());
        }
        solve(0, events.size(), order);
    }
};
// cases[i] is the case number at place i + 1; entries are {1, p, c} or {2, l, r}.
vector<long long> spreadTotals(const vector<int>& cases, const vector<array<int, 3>>& entries) {
    {
        vector<int> current(cases);
        vector<long long> slow;
        for (const auto& [kind, x, y] : entries) {
            if (kind == 1) {
                current[x - 1] = y;
                continue;
            }
            unordered_map<int, int> last;
            long long total = 0;
            for (int p = x; p <= y; p++) {
                auto found = last.find(current[p - 1]);
                if (found != last.end()) total += p - found->second;
                last[current[p - 1]] = p;
            }
            slow.push_back(total);
        }
        return slow;
    }
    int n = cases.size();
    vector<int> now(n + 1, 0);
    unordered_map<int, set<int>> places;
    Offline off;
    auto gap = [&](int u, int v, int sign) { off.events.push_back({u, v, sign * (v - u), -1}); };
    for (int p = 1; p <= n; p++) {
        now[p] = cases[p - 1];
        set<int>& group = places[now[p]];
        if (!group.empty()) gap(*group.rbegin(), p, 1);
        group.insert(p);
    }
    for (const auto& [kind, x, y] : entries) {
        if (kind == 2) {
            off.events.push_back({x, y, 0, (int)off.answers.size()});  // viz: ask
            off.answers.push_back(0);
            continue;
        }
        if (now[x] == y) continue;
        set<int>& from = places[now[x]];
        auto it = from.find(x);
        int u = it == from.begin() ? 0 : *prev(it);
        auto after = std::next(it);
        int v = after == from.end() ? 0 : *after;
        if (u) gap(u, x, -1);
        if (v) gap(x, v, -1);
        if (u && v) gap(u, v, 1);
        from.erase(it);
        set<int>& to = places[y];
        auto at = to.lower_bound(x);
        v = at == to.end() ? 0 : *at;
        u = at == to.begin() ? 0 : *prev(at);
        if (u && v) gap(u, v, -1);
        if (u) gap(u, x, 1);
        if (v) gap(x, v, 1);
        to.insert(x);
        now[x] = y;  // viz: change
    }
    off.run(n);
    return off.answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> cases(n);
    for (int& c : cases) cin >> c;
    vector<array<int, 3>> entries(q);
    for (auto& e : entries) cin >> e[0] >> e[1] >> e[2];
    for (long long total : spreadTotals(cases, entries)) cout << total << '\n';
    return 0;
}
