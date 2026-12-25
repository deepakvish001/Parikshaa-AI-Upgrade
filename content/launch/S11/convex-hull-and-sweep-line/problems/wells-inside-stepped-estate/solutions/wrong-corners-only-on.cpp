#include <bits/stdc++.h>
using namespace std;

vector<int> placeWells(const vector<long long>& xs, const vector<long long>& ys, const vector<long long>& wx, const vector<long long>& wy) {
    int n = xs.size(), q = wx.size();
    map<long long, vector<pair<long long, long long>>> across, along;
    vector<array<long long, 3>> events;
    for (int i = 0; i < n; i++) {
        int p = (i + n - 1) % n;
        if (ys[p] == ys[i]) {
            long long lo = min(xs[p], xs[i]), hi = max(xs[p], xs[i]);
            across[ys[i]].push_back({lo, hi});
            events.push_back({lo, ys[i], 1});
            events.push_back({hi, ys[i], -1});
        } else {
            along[xs[i]].push_back({min(ys[p], ys[i]), max(ys[p], ys[i])});
        }
    }
    vector<long long> levels;
    for (auto& line : across) {
        sort(line.second.begin(), line.second.end());
        levels.push_back(line.first);
    }
    for (auto& line : along) sort(line.second.begin(), line.second.end());
    auto touches = [](const map<long long, vector<pair<long long, long long>>>& lines, long long key, long long v) {
        auto it = lines.find(key);
        if (it == lines.end()) return false;
        auto k = upper_bound(it->second.begin(), it->second.end(), make_pair(v, LLONG_MAX));
        return k != it->second.begin() && (v == (k - 1)->second || v == (k - 1)->first);
    };
    sort(events.begin(), events.end());
    int size = levels.size(), total = 0;
    vector<int> tree(size + 1, 0), result(q, 0), order(q);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) { return wx[a] < wx[b]; });
    size_t done = 0;
    for (int w : order) {
        long long x = wx[w], y = wy[w];
        while (done < events.size() && events[done][0] <= x) {
            int at = lower_bound(levels.begin(), levels.end(), events[done][1]) - levels.begin() + 1;
            total += events[done][2];
            for (; at <= size; at += at & -at) tree[at] += events[done][2];
            done++;
        }
        if (touches(across, y, x) || touches(along, x, y)) {
            result[w] = 1;
            continue;
        }
        int below = 0;
        for (int at = upper_bound(levels.begin(), levels.end(), y) - levels.begin(); at; at -= at & -at) below += tree[at];
        result[w] = (total - below) % 2 ? 2 : 0;  // viz: well
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> xs(n), ys(n), wx(q), wy(q);
    for (int i = 0; i < n; i++) cin >> xs[i] >> ys[i];
    for (int i = 0; i < q; i++) cin >> wx[i] >> wy[i];
    const char* words[] = {"OUT", "ON", "IN"};
    for (int value : placeWells(xs, ys, wx, wy)) cout << words[value] << '\n';
    return 0;
}
