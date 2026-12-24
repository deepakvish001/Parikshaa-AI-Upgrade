#include <bits/stdc++.h>
using namespace std;

int root(vector<int>& parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

// cables[i] is {a, b}. Return the number of cables needed, 0, or -1.
int backupReady(int n, const vector<int>& generators, const vector<pair<int, int>>& cables) {
    vector<int> parent(n + 1), size_(n + 1, 1);
    iota(parent.begin(), parent.end(), 0);
    vector<char> power(n + 1, 0);
    for (int t : generators) power[t] = 1;
    int dark = n - (int)generators.size();
    if (dark == 0) return 0;
    int number = 0;
    for (auto [a, b] : cables) {
        number++;
        int ra = root(parent, a), rb = root(parent, b);
        if (ra != rb) {
            if (size_[ra] < size_[rb]) swap(ra, rb);
            if (!(power[ra] && power[rb])) dark--;
            power[ra] = power[ra] || power[rb];
            parent[rb] = ra;
            size_[ra] += size_[rb];
        }
        rb = root(parent, b);  // viz: cable
        if (dark == 0) return number;
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, g, m;
    cin >> n >> g >> m;
    vector<int> generators(g);
    for (int& t : generators) cin >> t;
    vector<pair<int, int>> cables(m);
    for (auto& c : cables) cin >> c.first >> c.second;
    cout << backupReady(n, generators, cables) << '\n';
    return 0;
}
