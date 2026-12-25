#include <bits/stdc++.h>
using namespace std;

struct Part {
    int lo, hi, depth, parent;
    bool isLeft;
};

// saved, side: screen numbers. Return the level-by-level list.
vector<int> restoreMenu(const vector<int>& saved, const vector<int>& side) {
    int n = saved.size();
    vector<int> where(n + 1), leftOf(n + 1), rightOf(n + 1);
    for (int k = 0; k < n; k++) where[side[k]] = k;
    vector<Part> parts{{0, n, 0, 0, false}};
    int at = 0;
    while (!parts.empty()) {
        Part p = parts.back();
        parts.pop_back();
        int x = saved[at++];
        int k = std::min(std::max(where[x], p.lo), p.hi - 1);
        if (p.parent) (p.isLeft ? leftOf : rightOf)[p.parent] = x;  // viz: place
        Part a{p.lo, k, p.depth + 1, x, true};
        Part b{k + 1, p.hi, p.depth + 1, x, false};
        if (p.depth == 1) swap(a, b);
        if (b.lo < b.hi) parts.push_back(b);
        if (a.lo < a.hi) parts.push_back(a);
    }
    vector<int> order{saved[0]};
    for (size_t i = 0; i < order.size(); i++) {
        int x = order[i];
        if (leftOf[x]) order.push_back(leftOf[x]);
        if (rightOf[x]) order.push_back(rightOf[x]);
    }
    return order;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> saved(n), side(n);
    for (int& x : saved) cin >> x;
    for (int& x : side) cin >> x;
    vector<int> order = restoreMenu(saved, side);
    for (int i = 0; i < n; i++) cout << order[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
