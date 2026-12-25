#include <bits/stdc++.h>
using namespace std;

static pair<int, int> findRoot(vector<int>& parent, vector<int>& flip, int x) {
    int parity = 0;
    while (parent[x] != x) {
        if (parent[parent[x]] != parent[x]) {
            flip[x] ^= flip[parent[x]];
            parent[x] = parent[parent[x]];
        }
        parity ^= flip[x];
        x = parent[x];
    }
    return {x, parity};
}
// Bird i stays from a[i] to b[i] (over the new year if b[i] < a[i]). Return the ways modulo 1000000007.
int countRingings(int n, int D, const vector<int>& a, const vector<int>& b) {
    vector<array<int, 3>> pieces;
    for (int i = 0; i < n; i++) {
        if (a[i] <= b[i]) {
            pieces.push_back({a[i], b[i], i});
        } else {
            pieces.push_back({a[i], D, i});
            pieces.push_back({1, b[i], i});
        }
    }
    sort(pieces.begin(), pieces.end());
    vector<int> parent(n), flip(n, 0);
    for (int i = 0; i < n; i++) parent[i] = i;
    int groups = n;
    vector<pair<int, int>> present, kept;
    for (auto& [start, end, bird] : pieces) {
        kept.clear();  // viz: piece
        for (auto& p : present)
            if (p.first >= start) kept.push_back(p);
        present = kept;
        if (present.size() >= 2) return 0;
        if (!present.empty()) {
            auto [u, pu] = findRoot(parent, flip, bird);
            auto [v, pv] = findRoot(parent, flip, present[0].second);
            if (u != v) {
                parent[u] = v;
                flip[u] = pu ^ pv ^ 1;
                groups--;
            } else if (pu == pv) {
                return 0;
            }
        }
        present.push_back({end, bird});
    }
    long long ways = 1;
    for (int i = 0; i < groups; i++) ways = ways * 2 % 1000000007;
    return (int)ways;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, D;
    cin >> n >> D;
    vector<int> a(n), b(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> b[i];
    cout << countRingings(n, D, a, b) << '\n';
    return 0;
}
