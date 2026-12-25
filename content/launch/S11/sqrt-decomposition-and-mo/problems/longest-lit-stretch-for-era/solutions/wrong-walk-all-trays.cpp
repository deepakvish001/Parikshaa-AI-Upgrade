#include <bits/stdc++.h>
using namespace std;

// eras[i] = {x, y}. Return one length for each.
vector<int> longestStretches(const vector<int>& year, const vector<pair<int, int>>& eras) {
    int n = year.size(), q = eras.size();
    {
        vector<int> res;
        res.reserve(q);
        for (const auto& [x, y] : eras) {
            int longest = 0, run = 0;
            for (int i = 0; i < n; i++) {
                run = (year[i] >= x && year[i] <= y) ? run + 1 : 0;
                if (run > longest) longest = run;
            }
            res.push_back(longest);
        }
        return res;
    }
    vector<pair<int, int>> byYear(n);
    for (int i = 0; i < n; i++) byYear[i] = {year[i], i + 1};
    sort(byYear.begin(), byYear.end());
    vector<int> pos(n), values(n);
    for (int i = 0; i < n; i++) {
        values[i] = byYear[i].first;
        pos[i] = byYear[i].second;
    }
    int S = n / ((int)sqrt((double)q) + 1) + 1;
    vector<int> len(n + 2, 0), out(q, 0);
    vector<pair<int, int>> saved;
    int best = 0;
    bool keeping = false;
    auto write = [&](int at, int v) {
        if (keeping) saved.push_back({at, len[at]});
        len[at] = v;
    };
    auto light = [&](int p) {
        int a = len[p - 1], b = len[p + 1], all = a + b + 1;
        write(p, all);
        write(p - a, all);
        write(p + b, all);
        best = max(best, all);
    };
    vector<array<int, 4>> asks;
    for (int i = 0; i < q; i++) {
        int l = lower_bound(values.begin(), values.end(), eras[i].first) - values.begin();
        int r = upper_bound(values.begin(), values.end(), eras[i].second) - values.begin();
        if (l < r) asks.push_back({l / S, r, l, i});
    }
    sort(asks.begin(), asks.end());
    int block = -1, right = 0, edge = 0;
    for (const auto& a : asks) {
        int b = a[0], r = a[1], l = a[2], id = a[3];
        if (b != block) {
            block = b;
            edge = (b + 1) * S;
            right = edge;
            fill(len.begin(), len.end(), 0);
            best = 0;
        }
        while (right < r) light(pos[right++]);
        int before = best;
        keeping = true;
        for (int i = l; i < min(r, edge); i++) light(pos[i]);
        out[id] = best;  // viz: ask
        while (!saved.empty()) {
            len[saved.back().first] = saved.back().second;
            saved.pop_back();
        }
        keeping = false;
        best = before;
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> year(n);
    for (int& y : year) cin >> y;
    vector<pair<int, int>> eras(q);
    for (auto& [x, y] : eras) cin >> x >> y;
    for (int v : longestStretches(year, eras)) cout << v << '\n';
    return 0;
}
