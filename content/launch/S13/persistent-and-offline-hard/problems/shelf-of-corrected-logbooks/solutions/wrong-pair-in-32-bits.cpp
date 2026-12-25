#include <bits/stdc++.h>
using namespace std;

// p holds the pages of book 0, copies[j - 1] = {f, x, v} of book j. Return the book numbers in order.
vector<int> shelfOrder(const vector<int>& p, const vector<array<int, 3>>& copies) {
    int n = p.size(), q = copies.size(), height = 0;
    while ((1 << height) < n) height++;
    int size_ = 1 << height;
    // nodes 1..2*size_-1: the tree of book 0; then height + 1 new nodes for each copy, from its root down
    int end_ = 2 * size_ + q * (height + 1);
    vector<int> left_(end_, 0), right_(end_, 0), rank_(end_, 0), root(1, 1);
    for (int i = 1; i < size_; i++) {
        left_[i] = 2 * i;
        right_[i] = 2 * i + 1;
    }
    for (int i = 0; i < n; i++) rank_[size_ + i] = p[i];
    int node = 2 * size_;
    for (auto& c : copies) {
        int old = root[c[0]];
        root.push_back(node);
        for (int d = height - 1; d >= 0; d--, node++) {
            if ((c[1] - 1) >> d & 1) {
                left_[node] = left_[old];
                right_[node] = node + 1;
                old = right_[old];
            } else {
                left_[node] = node + 1;
                right_[node] = right_[old];
                old = left_[old];
            }
        }
        rank_[node++] = c[2];  // viz: copy
    }
    const long long base = 200001;  // larger than every rank
    vector<int> blocks;
    vector<long long> pairs_, sorted_;
    for (int d = height - 1; d >= 0; d--) {
        blocks.clear();
        pairs_.clear();
        for (int b = 1 << d; b < (2 << d); b++) blocks.push_back(b);
        for (int b = 2 * size_ + d; b < end_; b += height + 1) blocks.push_back(b);
        for (int b : blocks) pairs_.push_back((int)(rank_[left_[b]] * base + rank_[right_[b]]));
        sorted_ = pairs_;
        sort(sorted_.begin(), sorted_.end());  // viz: level
        sorted_.erase(unique(sorted_.begin(), sorted_.end()), sorted_.end());
        for (size_t i = 0; i < blocks.size(); i++) {
            rank_[blocks[i]] = lower_bound(sorted_.begin(), sorted_.end(), pairs_[i]) - sorted_.begin();
        }
    }
    vector<int> order(q + 1);
    for (int j = 0; j <= q; j++) order[j] = j;
    sort(order.begin(), order.end(), [&](int a, int b) {
        int x = rank_[root[a]], y = rank_[root[b]];
        return x != y ? x < y : a < b;
    });
    return order;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> p(n);
    for (int& x : p) cin >> x;
    vector<array<int, 3>> copies(q);
    for (auto& c : copies) cin >> c[0] >> c[1] >> c[2];
    vector<int> order = shelfOrder(p, copies);
    for (int j = 0; j <= q; j++) cout << order[j] << (j < q ? ' ' : '\n');
    return 0;
}
