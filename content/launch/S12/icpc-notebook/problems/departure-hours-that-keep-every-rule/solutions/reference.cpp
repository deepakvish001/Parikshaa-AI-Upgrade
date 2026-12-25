#include <bits/stdc++.h>
using namespace std;

// windows[i] = {lo, hi} of boat i + 1. rules hold {type, u, v, s}. Return the hours, or an empty list.
vector<int> departures(int n, int K, const vector<pair<int, int>>& windows, const vector<array<int, 4>>& rules) {
    int width = K + 1, total = 2 * n * width;
    vector<vector<int>> edges(total);
    auto lit = [&](int boat, int a) {
        a = max(1, min(width, a));
        return 2 * (boat * width + a - 1);
    };
    auto either = [&](int x, int y) {
        edges[x ^ 1].push_back(y);
        edges[y ^ 1].push_back(x);
    };
    for (int i = 0; i < n; i++) {
        int lo = windows[i].first, hi = windows[i].second;
        either(lit(i, lo), lit(i, lo));
        either(lit(i, hi + 1) ^ 1, lit(i, hi + 1) ^ 1);
        for (int a = 1; a < width; a++) either(lit(i, a + 1) ^ 1, lit(i, a));
    }
    for (auto& r : rules) {
        int kind = r[0], u = r[1] - 1, v = r[2] - 1, s = r[3];
        for (int a = 1; a <= K; a++) {
            if (kind == 1) either(lit(u, a) ^ 1, lit(v, s - a + 1) ^ 1);
            else if (kind == 2) either(lit(u, a + 1), lit(v, s - a));
            else either(lit(v, a) ^ 1, lit(u, a + s));
        }
    }
    vector<int> low(total), seen(total), comp(total, -1), stack, at(total, 0), work;
    int clock = 0, parts = 0;
    for (int root = 0; root < total; root++) {
        if (seen[root]) continue;
        work = {root};
        while (!work.empty()) {
            int x = work.back();
            if (!seen[x]) {
                seen[x] = low[x] = ++clock;
                stack.push_back(x);
            }
            if (at[x] < (int)edges[x].size()) {
                int y = edges[x][at[x]++];
                if (!seen[y]) work.push_back(y);
                else if (comp[y] < 0) low[x] = min(low[x], seen[y]);
                continue;
            }
            work.pop_back();
            if (low[x] == seen[x]) {
                int y;
                do {
                    y = stack.back();
                    stack.pop_back();
                    comp[y] = parts;
                } while (y != x);
                parts++;
            }
            if (!work.empty()) low[work.back()] = min(low[work.back()], low[x]);
        }
    }
    vector<int> hours(n);
    for (int i = 0; i < n; i++)
        for (int a = 1; a <= width; a++) {
            int x = lit(i, a);
            if (comp[x] == comp[x ^ 1]) return {};
            if (comp[x] < comp[x ^ 1]) hours[i] = a;  // viz: hour
        }
    return hours;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, K, m;
    cin >> n >> K >> m;
    vector<pair<int, int>> windows(n);
    for (auto& w : windows) cin >> w.first >> w.second;
    vector<array<int, 4>> rules(m);
    for (auto& r : rules) cin >> r[0] >> r[1] >> r[2] >> r[3];
    vector<int> hours = departures(n, K, windows, rules);
    if (hours.empty()) {
        cout << "NO\n";
    } else {
        cout << "YES\n";
        for (int i = 0; i < n; i++) cout << hours[i] << (i + 1 < n ? ' ' : '\n');
    }
    return 0;
}
