#include <bits/stdc++.h>
using namespace std;

struct Event {
    int edge, j, sign, low, high;
};

// house i is at (xs[i], ys[i]); question j is the van (vx[j], vy[j]) with range ds[j].
vector<int> reachable(const vector<int>& xs, const vector<int>& ys, const vector<int>& vx, const vector<int>& vy, const vector<int>& ds) {
    int n = xs.size(), q = ds.size();
    vector<pair<int, int>> houses;
    vector<int> values, tree(n + 1, 0), answer(q, 0);
    for (int i = 0; i < n; i++) {
        houses.push_back({xs[i] + ys[i], xs[i] - ys[i]});
        values.push_back(xs[i] - ys[i]);
    }
    sort(houses.begin(), houses.end());
    sort(values.begin(), values.end());
    vector<Event> events;
    for (int j = 0; j < q; j++) {
        int u = vx[j] + vy[j], v = vx[j] - vy[j];
        int low = lower_bound(values.begin(), values.end(), v - ds[j]) - values.begin();
        int high = upper_bound(values.begin(), values.end(), v + ds[j]) - values.begin();
        events.push_back({u + ds[j], j, 1, low, high});
        events.push_back({u - ds[j] - 1, j, -1, low, high});
    }
    sort(events.begin(), events.end(), [](const Event& a, const Event& b) { return a.edge < b.edge; });
    int used = 0;
    for (const Event& ev : events) {
        while (used < n && houses[used].first <= ev.edge) {
            int i = lower_bound(values.begin(), values.end(), houses[used].second) - values.begin() + 1;  // viz: house
            for (; i <= n; i += i & -i) tree[i]++;
            used++;
        }
        int inside = 0;
        for (int i = ev.high; i > 0; i -= i & -i) inside += tree[i];
        for (int i = ev.low; i > 0; i -= i & -i) inside -= tree[i];
        answer[ev.j] += ev.sign * inside;  // viz: edge
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> xs(n), ys(n), vx(q), vy(q), ds(q);
    for (int i = 0; i < n; i++) cin >> xs[i] >> ys[i];
    for (int i = 0; i < q; i++) cin >> vx[i] >> vy[i] >> ds[i];
    for (int x : reachable(xs, ys, vx, vy, ds)) cout << x << '\n';
    return 0;
}
