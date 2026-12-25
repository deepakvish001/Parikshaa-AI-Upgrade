#include <bits/stdc++.h>
using namespace std;

// links has {t, u, v} for each day. Return the number of twin pairs after each day.
vector<long long> linkedPairs(int n, const vector<array<int, 3>>& links) {
    vector<int> label[2];
    vector<vector<int>> members[2];
    for (int s = 0; s < 2; s++) {
        label[s].resize(n + 1);
        members[s].resize(n + 1);
        for (int v = 0; v <= n; v++) label[s][v] = v, members[s][v] = {v};
    }
    long long base = n + 1, total = 0;
    unordered_map<long long, int> same;
    same.reserve(1 << 20);
    for (int v = 1; v <= n; v++) same[v * base + v] = 1;
    vector<long long> out;
    for (const auto& link : links) {
        int side = link[0] - 1;
        int a = label[side][link[1]], b = label[side][link[2]];
        if (a != b) {
            auto& group = members[side];
            if (group[a].size() < group[b].size()) swap(a, b);
            for (int x : group[b]) {
                long long old = label[0][x] * base + label[1][x];
                total -= --same[old];
                label[side][x] = a;
                total += same[label[0][x] * base + label[1][x]]++;
                group[a].push_back(x);
            }
            group[b].clear();
        }
        out.push_back(total);  // viz: day
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<array<int, 3>> links(q);
    for (auto& link : links) cin >> link[0] >> link[1] >> link[2];
    for (long long pairs : linkedPairs(n, links)) cout << pairs << '\n';
    return 0;
}
