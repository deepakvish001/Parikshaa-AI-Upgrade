#include <bits/stdc++.h>
using namespace std;

// events[i] is {1, i, x} or {2, l, r}. Return the answers of type 2.
vector<int> seriesCounts(vector<int> year, const vector<array<int, 3>>& events) {
    struct Ask { int l, r, t, id; };
    struct Swap { int pos, from, to; };
    vector<Ask> asks;
    vector<Swap> swaps;
    vector<int> now = year;
    for (const auto& e : events) {
        if (e[0] == 1) {
            swaps.push_back({e[1] - 1, now[e[1] - 1], e[2]});
            now[e[1] - 1] = e[2];
        } else {
            asks.push_back({e[1] - 1, e[2] - 1, (int)swaps.size(), (int)asks.size()});
        }
    }
    int n = year.size();
    int B = max(1, (int)pow((double)n, 2.0 / 3.0));
    sort(asks.begin(), asks.end(), [&](const Ask& a, const Ask& b) {
        if (a.l / B != b.l / B) return a.l < b.l;
        if (a.r / B != b.r / B) return a.r < b.r;
        return ((a.r / B) & 1) ? a.t > b.t : a.t < b.t;
    });
    vector<int> have(100002, 0), out(asks.size());
    int series = 0, l = 0, r = -1, t = 0;
    auto add = [&](int y) {
        if (have[y]++ == 0) series += have[y - 1] > 0 && have[y + 1] > 0 ? 0 : 1;
    };
    auto drop = [&](int y) {
        if (--have[y] == 0) series -= have[y - 1] > 0 && have[y + 1] > 0 ? 0 : 1;
    };
    auto put = [&](int pos, int y) {
        if (pos >= l && pos <= r) {
            drop(year[pos]);
            add(y);
        }
        year[pos] = y;
    };
    for (const Ask& a : asks) {
        while (l > a.l) add(year[--l]);
        while (r < a.r) add(year[++r]);
        while (l < a.l) drop(year[l++]);
        while (r > a.r) drop(year[r--]);
        while (t < a.t) {
            put(swaps[t].pos, swaps[t].to);
            t++;
        }
        while (t > a.t) {
            t--;
            put(swaps[t].pos, swaps[t].from);
        }
        out[a.id] = series;  // viz: ask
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
    vector<array<int, 3>> events(q);
    for (auto& e : events) cin >> e[0] >> e[1] >> e[2];
    for (int v : seriesCounts(year, events)) cout << v << '\n';
    return 0;
}
