#include <bits/stdc++.h>
using namespace std;

// A set of small numbers that knows ranks: a Fenwick tree with one flag a number.
struct Ranked {
    int m, size = 0, high = 1;
    vector<int> tree;
    vector<char> has;
    Ranked(int m) : m(m), tree(m + 1, 0), has(m, 0) {
        while (high * 2 <= m) high *= 2;
    }
    void put(int i, bool on) {
        if (has[i] == on) return;
        has[i] = on;
        int step = on ? 1 : -1;
        size += step;
        for (int at = i + 1; at <= m; at += at & -at) tree[at] += step;
    }
    int rankOf(int i) const {
        int total = 0;
        for (int at = i; at > 0; at -= at & -at) total += tree[at];
        return total;
    }
    int kth(int k) const {
        int at = 0;
        for (int step = high; step > 0; step /= 2)
            if (at + step <= m && tree[at + step] <= k) {
                at += step;
                k -= tree[at];
            }
        return at;
    }
};
long long closedPlots(const vector<long long>& x1, const vector<long long>& y1, const vector<long long>& x2, const vector<long long>& y2) {
    int n = x1.size();
    vector<array<long long, 3>> events;
    vector<long long> levels;
    for (int i = 0; i < n; i++) {
        if (y1[i] == y2[i]) {
            events.push_back({min(x1[i], x2[i]), 0, i});
            events.push_back({max(x1[i], x2[i]), 2, i});
            levels.push_back(y1[i]);
        } else {
            events.push_back({x1[i], 1, i});
        }
    }
    sort(events.begin(), events.end());
    sort(levels.begin(), levels.end());
    levels.erase(unique(levels.begin(), levels.end()), levels.end());
    int m = levels.size();
    Ranked active(m), loose(m);
    vector<int> parent(n), owner(m, 0);
    iota(parent.begin(), parent.end(), 0);
    auto root = [&](int a) {
        while (parent[a] != a) a = parent[a] = parent[parent[a]];
        return a;
    };
    long long meetings = 0, unions = 0;
    auto join = [&](int a, int b) {
        a = root(a);
        b = root(b);
        if (a != b) {
            parent[a] = b;
            unions++;
        }
    };
    for (auto& e : events) {
        int kind = e[1], i = e[2];
        if (kind != 1) {
            int y = lower_bound(levels.begin(), levels.end(), y1[i]) - levels.begin();
            int at = active.rankOf(y);
            if (kind == 0) {
                owner[y] = i;
                active.put(y, true);
                loose.put(y, true);
                if (at) loose.put(active.kth(at - 1), true);
            } else {
                active.put(y, false);
                if (loose.has[y]) {
                    loose.put(y, false);
                    if (at) loose.put(active.kth(at - 1), true);
                }
            }
        } else {
            int from = lower_bound(levels.begin(), levels.end(), min(y1[i], y2[i])) - levels.begin();
            int to = upper_bound(levels.begin(), levels.end(), max(y1[i], y2[i])) - levels.begin();
            int lo = active.rankOf(from), hi = active.rankOf(to);
            if (hi > lo) {
                meetings += hi - lo;
                int first = active.kth(lo), final = active.kth(hi - 1);
                join(i, owner[first]);
                int k = loose.rankOf(first);
                while (k < loose.size) {
                    int y = loose.kth(k);
                    if (y >= final) break;
                    join(owner[y], owner[active.kth(active.rankOf(y) + 1)]);
                    loose.put(y, false);
                }
            }
            long long passDone = meetings - unions;  // viz: wall
            (void)passDone;
        }
    }
    return meetings - unions;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> x1(n), y1(n), x2(n), y2(n);
    for (int i = 0; i < n; i++) cin >> x1[i] >> y1[i] >> x2[i] >> y2[i];
    cout << closedPlots(x1, y1, x2, y2) << '\n';
    return 0;
}
