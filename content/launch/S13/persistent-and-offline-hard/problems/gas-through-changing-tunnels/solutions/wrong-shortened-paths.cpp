#include <bits/stdc++.h>
using namespace std;

// events holds {1, a, b}, {2, i, 0}, {3, c, g} and {4, c, 0}. Return the values of all readings.
vector<long long> gasReadings(int n, const vector<array<int, 3>>& events) {
    vector<array<int, 3>> work;  // the leaks and the readings: the time line
    for (auto& e : events) {
        if (e[0] >= 3) work.push_back(e);
    }
    int total = work.size(), size_ = 1;
    while (size_ < total) size_ *= 2;
    vector<vector<pair<int, int>>> block(2 * size_);
    auto spread = [&](int a, int b, int first, int last) {  // open during work[first..last-1]
        for (first += size_, last += size_; first < last; first /= 2, last /= 2) {
            if (first & 1) block[first++].push_back({a, b});
            if (last & 1) block[--last].push_back({a, b});
        }
    };
    vector<array<int, 3>> tunnels;
    int now = 0;
    for (auto& e : events) {
        if (e[0] == 1) {
            tunnels.push_back({e[1], e[2], now});
        } else if (e[0] == 2) {
            auto& t = tunnels[e[1] - 1];
            spread(t[0], t[1], t[2], now);
            t[2] = -1;
        } else {
            now++;
        }
    }
    for (auto& t : tunnels) {
        if (t[2] >= 0) spread(t[0], t[1], t[2], now);
    }

    vector<int> up(n + 1), many(n + 1, 1), hung;
    for (int i = 0; i <= n; i++) up[i] = i;
    vector<long long> tag(n + 1, 0);  // the meter of x is the sum of the tags from x up to its root
    vector<long long> readings;
    auto root = [&](int x) {
        while (up[x] != x) {
            up[x] = up[up[x]];
            x = up[x];
        }
        return x;
    };
    function<void(int, int, int)> visit = [&](int node, int first, int width) {
        if (first >= total) return;
        size_t mark = hung.size();
        for (auto& t : block[node]) {
            int a = root(t.first), b = root(t.second);
            if (a == b) continue;
            if (many[a] > many[b]) swap(a, b);
            up[a] = b;
            many[b] += many[a];
            tag[a] -= tag[b];
            hung.push_back(a);
        }
        if (width == 1) {
            int x = work[first][1];
            if (work[first][0] == 3) {
                x = root(x);
                tag[x] += work[first][2];  // viz: leak
            } else {
                long long meter = tag[x];
                while (up[x] != x) {
                    x = up[x];
                    meter += tag[x];
                }
                readings.push_back(meter);  // viz: read
            }
        } else {
            visit(2 * node, first, width / 2);
            visit(2 * node + 1, first + width / 2, width / 2);
        }
        while (hung.size() > mark) {
            int a = hung.back(), b = up[a];
            hung.pop_back();
            tag[a] += tag[b];
            many[b] -= many[a];
            up[a] = a;
        }
    };
    visit(1, 0, size_);
    return readings;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<array<int, 3>> events(q, array<int, 3>{0, 0, 0});
    for (auto& e : events) {
        cin >> e[0] >> e[1];
        if (e[0] % 2 == 1) cin >> e[2];
    }
    for (long long x : gasReadings(n, events)) cout << x << '\n';
    return 0;
}
