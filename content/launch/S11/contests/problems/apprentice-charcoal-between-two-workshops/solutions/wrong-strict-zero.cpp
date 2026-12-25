#include <bits/stdc++.h>
using namespace std;

struct Lane { int a, b, c; };

// Return the number of good ordered pairs.
long long goodTrips(int n, long long h, const vector<Lane>& lanes) {
    vector<vector<pair<int, int>>> near(n + 1);
    for (const Lane& l : lanes) {
        near[l.a].push_back({l.b, l.c});
        near[l.b].push_back({l.a, l.c});
    }
    struct Walk { int v, parent; long long s, low, high; };
    vector<char> gone(n + 1, 0);
    vector<int> size(n + 1, 0), todo(1, 1);
    long long total = 0;
    while (!todo.empty()) {
        int start = todo.back();
        todo.pop_back();
        vector<pair<int, int>> order(1, {start, 0});
        for (size_t i = 0; i < order.size(); i++) {
            auto [v, parent] = order[i];
            for (auto [u, c] : near[v])
                if (u != parent && !gone[u]) order.push_back({u, v});
        }
        int whole = order.size(), centre = 0;
        for (auto& p : order) size[p.first] = 1;
        for (int i = whole - 1; i > 0; i--) size[order[i].second] += size[order[i].first];
        for (auto& p : order)
            if (size[p.first] * 2 >= whole) centre = p.first;
        gone[centre] = 1;
        vector<long long> everyLow(1, 0), firsts;
        for (auto [child, weight] : near[centre]) {
            if (gone[child]) continue;
            todo.push_back(child);
            vector<Walk> branch(1, {child, centre, weight, min(0, weight), max(0, weight)});
            for (size_t i = 0; i < branch.size(); i++) {
                Walk x = branch[i];
                for (auto [u, c] : near[x.v])
                    if (u != x.parent && !gone[u]) {
                        long long t = x.s + c;
                        branch.push_back({u, x.v, t, min(x.low, t), max(x.high, t)});
                    }
            }
            vector<long long> lows, mine;
            for (const Walk& x : branch) {
                lows.push_back(x.low);
                if (h + x.s - x.high >= 0) mine.push_back(-h - x.s);
            }
            sort(lows.begin(), lows.end());
            for (long long need : mine) total -= lows.end() - upper_bound(lows.begin(), lows.end(), need);
            everyLow.insert(everyLow.end(), lows.begin(), lows.end());
            firsts.insert(firsts.end(), mine.begin(), mine.end());
        }
        sort(everyLow.begin(), everyLow.end());
        for (long long need : firsts) total += everyLow.end() - upper_bound(everyLow.begin(), everyLow.end(), need);
        total += everyLow.end() - lower_bound(everyLow.begin(), everyLow.end(), -h) - 1;  // viz: centre
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long h;
    cin >> n >> h;
    vector<Lane> lanes(n - 1);
    for (auto& l : lanes) cin >> l.a >> l.b >> l.c;
    cout << goodTrips(n, h, lanes) << '\n';
    return 0;
}
