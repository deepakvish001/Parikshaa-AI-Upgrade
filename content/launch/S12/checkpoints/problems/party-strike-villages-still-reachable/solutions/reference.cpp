#include <bits/stdc++.h>
using namespace std;

struct Strike {
    vector<vector<pair<int, int>>> byParty;
    vector<int> parent, size, merged;
    vector<long long> answer;
    long long pairs = 0;

    int root(int x) const {
        while (parent[x] != x) x = parent[x];
        return x;
    }

    void add(int first, int last) {
        for (int g = first; g <= last; g++) {
            for (auto [u, v] : byParty[g]) {
                u = root(u);
                v = root(v);
                if (u == v) continue;
                if (size[u] < size[v]) swap(u, v);
                pairs += (long long)size[u] * size[v];
                parent[v] = u;
                size[u] += size[v];
                merged.push_back(v);  // viz: join
            }
        }
    }

    void undo(size_t mark) {
        while (merged.size() > mark) {
            int v = merged.back();
            merged.pop_back();
            int u = parent[v];
            size[u] -= size[v];
            pairs -= (long long)size[u] * size[v];
            parent[v] = v;
        }
    }

    void solve(int lo, int hi) {
        if (lo == hi) {
            answer[lo] = pairs;  // viz: answer
            return;
        }
        int mid = (lo + hi) / 2;
        size_t mark = merged.size();
        add(mid + 1, hi);
        solve(lo, mid);
        undo(mark);
        add(lo, mid);
        solve(mid + 1, hi);
        undo(mark);
    }
};

// roads holds {u, v, g}. Return the k counts.
vector<long long> openPairs(int n, int k, const vector<array<int, 3>>& roads) {
    Strike s;
    s.byParty.resize(k + 1);
    for (auto& [u, v, g] : roads) s.byParty[g].push_back({u, v});
    s.parent.resize(n + 1);
    iota(s.parent.begin(), s.parent.end(), 0);
    s.size.assign(n + 1, 1);
    s.answer.assign(k + 1, 0);
    s.solve(1, k);
    return vector<long long>(s.answer.begin() + 1, s.answer.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<array<int, 3>> roads(m);
    for (auto& [u, v, g] : roads) cin >> u >> v >> g;
    for (long long x : openPairs(n, k, roads)) cout << x << '\n';
    return 0;
}
