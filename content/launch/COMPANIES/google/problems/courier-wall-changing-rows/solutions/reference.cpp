#include <bits/stdc++.h>
using namespace std;

struct Event {
    int type, i, l, r, c;
    string s;
};

struct Block {
    int out[8];
    int jam[8];
};
// wall[i] is row i + 1. Return {row, column} for every event of type 2.
vector<pair<int, int>> trackParcels(int h, int w, const vector<string>& wall, const vector<Event>& events) {
    int size = 1;
    while (size < h) size *= 2;
    vector<Block> t(2 * size);
    for (auto& b : t)
        for (int c = 0; c < 8; c++) b.out[c] = c, b.jam[c] = 0;
    auto setRow = [&](int i, const string& s) {
        Block& b = t[size + i];
        for (int c = 0; c < w; c++) {
            int to = c;
            if (s[c] == 'L' && c > 0) to = c - 1;
            else if (s[c] == 'R' && c < w - 1) to = c + 1;
            b.out[c] = to;
            b.jam[c] = s[c] == 'X' ? i + 1 : 0;
        }
    };
    auto pull = [&](int node) {
        const Block& a = t[2 * node];
        const Block& b = t[2 * node + 1];
        for (int c = 0; c < w; c++) {
            int mid = a.out[c];
            if (a.jam[c]) t[node].out[c] = mid, t[node].jam[c] = a.jam[c];
            else t[node].out[c] = b.out[mid], t[node].jam[c] = b.jam[mid];
        }
    };
    for (int i = 0; i < h; i++) setRow(i, wall[i]);
    for (int node = size - 1; node > 0; node--) pull(node);
    vector<pair<int, int>> reports;
    for (const Event& e : events) {
        if (e.type == 1) {
            setRow(e.i - 1, e.s);  // viz: change
            for (int node = (size + e.i - 1) / 2; node > 0; node /= 2) pull(node);
            continue;
        }
        vector<int> first, last;
        for (int lo = size + e.l - 1, hi = size + e.r; lo < hi; lo /= 2, hi /= 2) {
            if (lo & 1) first.push_back(lo++);
            if (hi & 1) last.push_back(--hi);
        }
        first.insert(first.end(), last.rbegin(), last.rend());
        int c = e.c - 1, stuck = 0;
        for (int node : first) {
            stuck = t[node].jam[c];
            c = t[node].out[c];  // viz: hop
            if (stuck) break;
        }
        reports.push_back({stuck, c + 1});
    }
    return reports;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int h, w, q;
    cin >> h >> w >> q;
    vector<string> wall(h);
    for (auto& s : wall) cin >> s;
    vector<Event> events(q);
    for (auto& e : events) {
        cin >> e.type;
        if (e.type == 1) cin >> e.i >> e.s;
        else cin >> e.l >> e.r >> e.c;
    }
    for (auto& p : trackParcels(h, w, wall, events)) cout << p.first << ' ' << p.second << '\n';
    return 0;
}
