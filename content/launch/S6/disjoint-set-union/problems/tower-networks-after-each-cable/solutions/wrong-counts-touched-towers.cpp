#include <bits/stdc++.h>
using namespace std;

int root(vector<int>& parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

// cables[i] is {a, b}. Return the number of networks after each cable.
vector<int> networkCounts(int n, const vector<pair<int, int>>& cables) {
    vector<int> parent(n + 1), size_(n + 1, 1);
    iota(parent.begin(), parent.end(), 0);
    int groups = n;
    vector<int> counts;
    vector<int> used(n + 1, 0);
    int fresh = n;
    for (auto [a, b] : cables) {
        if (a != b && (!used[a] || !used[b])) fresh--;
        used[a] = used[b] = 1;
        int ra = root(parent, a), rb = root(parent, b);
        if (ra != rb) {
            if (size_[ra] < size_[rb]) swap(ra, rb);
            parent[rb] = ra;
            size_[ra] += size_[rb];
            groups--;
        }
        counts.push_back(fresh);
    }
    return counts;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> cables(m);
    for (auto& c : cables) cin >> c.first >> c.second;
    for (int x : networkCounts(n, cables)) cout << x << '\n';
    return 0;
}
