#include <bits/stdc++.h>
using namespace std;

int up_[30005], size_[30005];
long long tag_[30005], seen_[30005];
vector<pair<int, int>> tree_[1 << 18];
vector<int> undo_;
int root_(int x) {
    while (up_[x] != x) x = up_[x];
    return x;
}
void cover_(int size, int lo, int hi, pair<int, int> e) {
    for (lo += size, hi += size; lo < hi; lo >>= 1, hi >>= 1) {
        if (lo & 1) tree_[lo++].push_back(e);
        if (hi & 1) tree_[--hi].push_back(e);
    }
}
void solve_(int node, int lo, int hi, const vector<array<int, 3>>& events) {
    if (lo >= (int)events.size()) return;
    size_t mark = undo_.size();
    for (auto& e : tree_[node]) {
        int x = root_(e.first), y = root_(e.second);
        if (x == y) continue;
        if (size_[x] < size_[y]) swap(x, y);
        up_[y] = x;
        size_[x] += size_[y];
        seen_[y] = tag_[x];  // viz: join
        undo_.push_back(y);
    }
    if (hi - lo == 1) {
        if (events[lo][0] == 3) tag_[root_(events[lo][1])] += events[lo][2];  // viz: send
    } else {
        int mid = (lo + hi) / 2;
        solve_(2 * node, lo, mid, events);
        solve_(2 * node + 1, mid, hi, events);
    }
    while (undo_.size() > mark) {
        int y = undo_.back();
        undo_.pop_back();
        int x = up_[y];
        tag_[y] += tag_[x] - seen_[y];  // viz: split
        size_[x] -= size_[y];
        up_[y] = y;
    }
}
// events[j] = {kind, a, b} with domes from 1. Return n totals.
vector<long long> receivedTotals(int n, const vector<array<int, 3>>& events) {
    int q = events.size(), size = 1;
    while (size < q) size *= 2;
    map<pair<int, int>, int> born;
    for (int i = 0; i < q; i++) {
        auto [kind, a, b] = events[i];
        if (kind == 3) continue;
        pair<int, int> key = {min(a, b), max(a, b)};
        if (kind == 1) born[key] = i;
        else {
            cover_(size, born[key], i, key);
            born.erase(key);
        }
    }
    for (auto& [key, i] : born) cover_(size, i, q, key);
    for (int i = 1; i <= n; i++) { up_[i] = i; size_[i] = 1; }
    solve_(1, 0, size, events);
    return vector<long long>(tag_ + 1, tag_ + n + 1);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<array<int, 3>> events(q);
    for (auto& e : events) cin >> e[0] >> e[1] >> e[2];
    vector<long long> out = receivedTotals(n, events);
    for (int i = 0; i < n; i++) cout << out[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
