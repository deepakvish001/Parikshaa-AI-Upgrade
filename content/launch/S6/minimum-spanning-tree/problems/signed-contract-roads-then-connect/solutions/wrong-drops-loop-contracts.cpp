#include <bits/stdc++.h>
using namespace std;

int findRoot(vector<int>& parent, int x) {
    while (parent[x] != x) x = parent[x] = parent[parent[x]];
    return x;
}

// Each road is {u, v, c, s}. Return the smallest total, or -1.
long long totalRepair(int n, const vector<array<int, 4>>& roads) {
    vector<int> parent(n + 1);
    iota(parent.begin(), parent.end(), 0);
    long long total = 0;
    int groups = n;
    vector<array<int, 3>> freeRoads;
    for (auto& r : roads) {
        if (!r[3]) {
            freeRoads.push_back({r[2], r[0], r[1]});
            continue;
        }
        int a = findRoot(parent, r[0]), b = findRoot(parent, r[1]);
        if (a != b) {
            total += r[2];
            parent[a] = b;
            groups--;
        }
    }
    sort(freeRoads.begin(), freeRoads.end());
    for (auto& r : freeRoads) {
        int a = findRoot(parent, r[1]), b = findRoot(parent, r[2]);
        if (a != b) {  // viz: pick
            parent[a] = b;
            total += r[0];
            groups--;
        }
    }
    return groups == 1 ? total : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 4>> roads(m);
    for (auto& r : roads) cin >> r[0] >> r[1] >> r[2] >> r[3];
    cout << totalRepair(n, roads) << '\n';
    return 0;
}
