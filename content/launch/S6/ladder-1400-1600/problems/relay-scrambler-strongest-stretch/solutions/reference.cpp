#include <bits/stdc++.h>
using namespace std;

// parent[i], mask[i] are for towers 2..n. Return the answers for towers 2..n.
vector<int> bestStretch(int n, int L, const vector<int>& parent, const vector<int>& mask) {
    vector<int> first(n + 1, 0), nxt(n + 1, 0), value(n + 1, 0);
    for (int i = n; i >= 2; i--) { nxt[i] = first[parent[i]]; first[parent[i]] = i; }
    for (int i = 2; i <= n; i++) value[i] = value[parent[i]] ^ mask[i];
    vector<array<int, 2>> child(n * 21 + 2, {0, 0});
    vector<int> cnt(n * 21 + 2, 0);
    int used = 1;
    auto change = [&](int x, int delta) {
        int node = 0;
        for (int bit = 19; bit >= 0; bit--) {
            int side = x >> bit & 1;
            if (!child[node][side]) child[node][side] = used++;
            node = child[node][side];
            cnt[node] += delta;
        }
    };
    auto query = [&](int x) {
        int node = 0, result = 0;
        for (int bit = 19; bit >= 0; bit--) {
            int side = x >> bit & 1;
            int want = child[node][!side];
            if (want && cnt[want]) { node = want; result |= 1 << bit; }
            else node = child[node][side];
        }
        return result;
    };
    vector<int> answer(n + 1, 0), path;
    vector<pair<int, bool>> todo = {{1, false}};
    while (!todo.empty()) {
        auto [v, leaving] = todo.back();
        todo.pop_back();
        int d = leaving ? (int)path.size() - 1 : (int)path.size();
        int old = d - L - 1;
        if (leaving) {
            path.pop_back();
            if (d) change(value[path[d - 1]], -1);
            if (old >= 0) change(value[path[old]], 1);
            continue;
        }
        if (d) change(value[path[d - 1]], 1);
        if (old >= 0) change(value[path[old]], -1);
        if (d) answer[v] = query(value[v]);  // viz: ask
        path.push_back(v);
        todo.push_back({v, true});
        for (int c = first[v]; c; c = nxt[c]) todo.push_back({c, false});
    }
    return vector<int>(answer.begin() + 2, answer.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, L;
    cin >> n >> L;
    vector<int> parent(n + 1, 0), mask(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i] >> mask[i];
    for (int x : bestStretch(n, L, parent, mask)) cout << x << ' ';
    cout << '\n';
    return 0;
}
