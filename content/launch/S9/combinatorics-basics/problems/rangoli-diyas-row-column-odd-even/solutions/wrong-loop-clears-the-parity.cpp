#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

int findRoot(vector<int>& parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

// a, b: wishes of rows and columns. cells: (row, column), 1-based. Return k counts.
vector<long long> waysAfterEach(const vector<int>& a, const vector<int>& b, const vector<pair<int, int>>& cells) {
    int h = a.size();
    vector<int> odd(a);
    odd.insert(odd.end(), b.begin(), b.end());
    int n = odd.size();
    vector<int> parent(n), sz(n, 1);
    iota(parent.begin(), parent.end(), 0);
    int bad = 0;
    for (int v : odd) bad += v;
    long long power = 1;
    vector<long long> out;
    for (auto& cell : cells) {
        int x = findRoot(parent, cell.first - 1);
        int y = findRoot(parent, h + cell.second - 1);
        if (x == y) {
            power = power * 2 % MOD;
            odd[x] ^= odd[y];
        } else {
            if (sz[x] < sz[y]) swap(x, y);
            bad -= odd[x] + odd[y];
            parent[y] = x;
            sz[x] += sz[y];
            odd[x] ^= odd[y];
            bad += odd[x];
        }
        out.push_back(bad ? 0 : power);  // viz: add
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int h, w, k;
    cin >> h >> w >> k;
    vector<int> a(h), b(w);
    for (int& v : a) cin >> v;
    for (int& v : b) cin >> v;
    vector<pair<int, int>> cells(k);
    for (auto& cell : cells) cin >> cell.first >> cell.second;
    vector<long long> out = waysAfterEach(a, b, cells);
    for (int i = 0; i < k; i++) cout << out[i] << (i + 1 < k ? ' ' : '\n');
    return 0;
}
