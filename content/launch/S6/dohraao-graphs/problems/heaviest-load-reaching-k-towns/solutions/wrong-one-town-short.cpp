#include <bits/stdc++.h>
using namespace std;

int findGroup(vector<int>& group, int x) {
    while (group[x] != x) {
        group[x] = group[group[x]];
        x = group[x];
    }
    return x;
}

vector<int> heaviestLoads(int n, vector<array<int, 3>> roads, const vector<pair<int, int>>& questions) {
    int total = 2 * n;
    vector<int> group(total), above(total), size(total, 1), limit(total, 0);
    for (int i = 0; i < total; i++) group[i] = above[i] = i;
    sort(roads.begin(), roads.end(), [](const array<int, 3>& a, const array<int, 3>& b) { return a[2] > b[2]; });
    int fresh = n;
    for (auto& [u, v, w] : roads) {
        int a = findGroup(group, u - 1), b = findGroup(group, v - 1);
        if (a != b) {
            group[a] = group[b] = above[a] = above[b] = fresh;  // viz: merge
            size[fresh] = size[a] + size[b];
            limit[fresh] = w;
            fresh++;
        }
    }
    vector<vector<int>> jumps = {above};
    for (int j = 1; j < 16; j++) {
        vector<int> step(total);
        for (int x = 0; x < total; x++) step[x] = jumps[j - 1][jumps[j - 1][x]];
        jumps.push_back(step);
    }
    vector<int> answers;
    for (auto [s, k] : questions) {
        int x = s - 1;
        for (int j = 15; j >= 0; j--)
            if (size[jumps[j][x]] < k - 1) x = jumps[j][x];
        if (size[x] >= k - 1 && x >= n) answers.push_back(limit[x]);
        else answers.push_back(above[x] != x ? limit[above[x]] : -1);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<array<int, 3>> roads(m);
    for (auto& e : roads) cin >> e[0] >> e[1] >> e[2];
    vector<pair<int, int>> questions(q);
    for (auto& e : questions) cin >> e.first >> e.second;
    for (int x : heaviestLoads(n, roads, questions)) cout << x << '\n';
    return 0;
}
