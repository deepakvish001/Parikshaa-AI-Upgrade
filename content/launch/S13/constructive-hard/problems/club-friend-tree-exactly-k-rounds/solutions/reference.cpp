#include <bits/stdc++.h>
using namespace std;

// the sum of the quotients, or a large number if x and y share a factor
long long members(long long x, long long y) {
    long long total = 0;
    while (y) {
        total += x / y;
        long long r = x % y;
        x = y;
        y = r;
    }
    return x == 1 ? total : LLONG_MAX;
}

// Return the friend pairs of one tree for each K; a tree with e pairs has e + 1 members.
vector<vector<pair<int, int>>> friendTrees(const vector<long long>& ks) {
    vector<vector<pair<int, int>>> trees;
    for (long long k : ks) {
        long long middle = max(1LL, (long long)(k / 1.618033988749895)), step = 0, y;
        while (true) {
            y = middle + step;
            if (y >= 1 && y <= k && members(k, y) <= 110) break;
            step = step > 0 ? -step : 1 - step;
        }
        vector<bool> moves;
        long long x = k;
        while (x > 1) {
            long long rest = x - y;
            moves.push_back(rest < y);
            if (rest >= y) {
                x = rest;
            } else {
                x = y;
                y = rest;
            }
        }
        vector<pair<int, int>> edges;
        int root = 1, n = 1;
        for (int i = (int)moves.size() - 1; i >= 0; i--) {
            n++;
            edges.push_back({root, n});  // viz: grow
            if (moves[i]) root = n;
        }
        trees.push_back(edges);
    }
    return trees;
}

int main() {
    int t;
    cin >> t;
    vector<long long> ks(t);
    for (auto& k : ks) cin >> k;
    for (auto& edges : friendTrees(ks)) {
        cout << edges.size() + 1 << '\n';
        for (auto& e : edges) cout << e.first << ' ' << e.second << '\n';
    }
    return 0;
}
