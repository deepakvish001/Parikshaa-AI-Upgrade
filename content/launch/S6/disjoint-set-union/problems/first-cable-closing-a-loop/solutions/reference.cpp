#include <bits/stdc++.h>
using namespace std;

int root(vector<int>& parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

// cables[i] is {a, b}. Return {first wasted cable or -1, number of wasted cables}.
pair<int, int> loopCables(int n, const vector<pair<int, int>>& cables) {
    vector<int> parent(n + 1), size_(n + 1, 1);
    iota(parent.begin(), parent.end(), 0);
    int first = -1, wasted = 0, number = 0;
    for (auto [a, b] : cables) {
        number++;
        int ra = root(parent, a), rb = root(parent, b);
        if (ra == rb) {
            wasted++;
            if (first == -1) first = number;
        } else {
            if (size_[ra] < size_[rb]) swap(ra, rb);
            parent[rb] = ra;
            size_[ra] += size_[rb];
        }
        rb = root(parent, b);  // viz: cable
    }
    return {first, wasted};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> cables(m);
    for (auto& c : cables) cin >> c.first >> c.second;
    auto [first, wasted] = loopCables(n, cables);
    cout << first << ' ' << wasted << '\n';
    return 0;
}
