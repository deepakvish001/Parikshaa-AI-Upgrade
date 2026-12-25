#include <bits/stdc++.h>
using namespace std;

// events: {1, i, x, 0} or {2, l, r, h}. Return {trips, heat} for every type 2.
vector<pair<int, int>> breakerRuns(int c, const vector<int>& w, const vector<array<int, 4>>& events) {
    int n = w.size(), size = 1;
    while (size < n) size *= 2;
    vector<array<int, 10>> endAt(2 * size), trips(2 * size);
    for (int v = 0; v < 2 * size; v++)
        for (int s = 0; s < 10; s++) {
            endAt[v][s] = s;
            trips[v][s] = 0;
        }
    auto leaf = [&](int v, int load) {
        for (int s = 0; s < c; s++) {
            bool full = s + load >= c;
            endAt[v][s] = full ? 0 : s + load;
            trips[v][s] = full ? 1 : 0;
        }
    };
    auto pull = [&](int v) {
        int a = 2 * v, b = a + 1;
        for (int s = 0; s < c; s++) {
            int m = endAt[a][s];
            endAt[v][s] = endAt[b][m];
            trips[v][s] = trips[a][s] + trips[b][m];
        }
    };
    for (int i = 0; i < n; i++) leaf(size + i, w[i]);
    for (int v = size - 1; v > 0; v--) pull(v);
    vector<pair<int, int>> answers;
    for (const auto& e : events) {
        if (e[0] == 1) {
            int v = size + e[1] - 1;
            leaf(v, e[2]);
            for (v /= 2; v > 0; v /= 2) pull(v);  // viz: pull
            continue;
        }
        vector<int> left, right;
        for (int lo = size + e[1] - 1, hi = size + e[2]; lo < hi; lo /= 2, hi /= 2) {
            if (lo & 1) left.push_back(lo++);
            if (hi & 1) right.push_back(--hi);
        }
        left.insert(left.end(), right.rbegin(), right.rend());
        int heat = e[3], total = 0;
        for (int v : left) {
            total += trips[v][heat];
            heat = endAt[v][heat];  // viz: pass
        }
        answers.push_back({total, heat});
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q, c;
    cin >> n >> q >> c;
    vector<int> w(n);
    for (int& v : w) cin >> v;
    vector<array<int, 4>> events(q);
    for (auto& e : events) {
        e = {0, 0, 0, 0};
        cin >> e[0] >> e[1] >> e[2];
        if (e[0] == 2) cin >> e[3];
    }
    for (auto& [trips, heat] : breakerRuns(c, w, events)) cout << trips << ' ' << heat << '\n';
    return 0;
}
