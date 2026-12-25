#include <bits/stdc++.h>
using namespace std;

static int sz_, height_;
static vector<int> on_, both_, none_, lazy_;
static void flipNode(int i, int length) {
    on_[i] = length - on_[i];
    swap(both_[i], none_[i]);
    if (i < sz_) lazy_[i] ^= 1;
}
static void pushDown(int leaf) {
    for (int h = height_; h > 0; h--) {
        int i = leaf >> h;
        if (lazy_[i]) {
            flipNode(2 * i, 1 << (h - 1));
            flipNode(2 * i + 1, 1 << (h - 1));
            lazy_[i] = 0;
        }
    }
}
static void pullUp(int leaf) {
    for (int i = leaf >> 1, length = 2; i > 0; i >>= 1, length *= 2) {
        on_[i] = on_[2 * i] + on_[2 * i + 1];
        both_[i] = both_[2 * i] + both_[2 * i + 1];
        none_[i] = none_[2 * i] + none_[2 * i + 1];
        if (lazy_[i]) {
            on_[i] = length - on_[i];
            swap(both_[i], none_[i]);
        }
    }
}
// parent[i] for i = 2..n; open is a string of 0 and 1; requests are {kind, v}. Return the answers of kind 2.
vector<int> boothGroups(int n, const vector<int>& parent, const string& open, const vector<pair<int, int>>& requests) {
    vector<int> span(n + 1, 1), start(n + 1, 0), spot(n + 1, 1);
    for (int v = n; v > 1; v--) span[parent[v]] += span[v];
    for (int v = 2; v <= n; v++) {
        start[v] = spot[parent[v]];
        spot[parent[v]] += span[v];
        spot[v] = start[v] + 1;
    }
    sz_ = 1;
    height_ = 0;
    while (sz_ < n) sz_ *= 2, height_++;
    on_.assign(2 * sz_, 0);
    both_.assign(2 * sz_, 0);
    none_.assign(2 * sz_, 0);
    lazy_.assign(sz_, 0);
    for (int v = 1; v <= n; v++) {
        int leaf = sz_ + start[v];
        int mine = open[v - 1] - '0';
        int above = v > 1 ? open[parent[v] - 1] - '0' : 0;
        on_[leaf] = mine;
        both_[leaf] = mine & above;
        none_[leaf] = (1 - mine) & (1 - above);
    }
    for (int i = sz_ - 1; i > 0; i--) {
        on_[i] = on_[2 * i] + on_[2 * i + 1];
        both_[i] = both_[2 * i] + both_[2 * i + 1];
        none_[i] = none_[2 * i] + none_[2 * i + 1];
    }
    vector<int> answers;
    for (auto [kind, v] : requests) {
        int first = sz_ + start[v], last = first + span[v] - 1;
        pushDown(first);  // viz: request
        pushDown(last);
        int opened = 0, links = 0;
        for (int lo = first, hi = last + 1, length = 1; lo < hi; lo >>= 1, hi >>= 1, length *= 2) {
            if (lo & 1) {
                if (kind == 1) flipNode(lo, length);
                else opened += on_[lo], links += both_[lo];
                lo++;
            }
            if (hi & 1) {
                --hi;
                if (kind == 1) flipNode(hi, length);
                else opened += on_[hi], links += both_[hi];
            }
        }
        if (kind == 1) {
            pullUp(first);
            pullUp(last);
        }
        pushDown(first);
        if (kind == 1) continue;
        int mine = on_[first];
        int above = mine ? both_[first] : 1 - none_[first];
        if (kind == 1) {
            above ^= 1;
            both_[first] = mine & above;
            none_[first] = (1 - mine) & (1 - above);
            pullUp(first);
        } else {
            answers.push_back(opened - links + (mine & above));
        }
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    string open;
    cin >> n >> q >> open;
    vector<int> parent(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    vector<pair<int, int>> requests(q);
    for (auto& [kind, v] : requests) cin >> kind >> v;
    for (int x : boothGroups(n, parent, open, requests)) cout << x << '\n';
    return 0;
}
