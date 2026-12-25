#include <bits/stdc++.h>
using namespace std;

static int nextFree(vector<int>& nxt, int x) {
    while (nxt[x] != x) {
        nxt[x] = nxt[nxt[x]];
        x = nxt[x];
    }
    return x;
}

static void searchAll(int n, const vector<vector<int>>& bad, const vector<int>& roots, vector<int>& order, vector<int>& sizes) {
    vector<int> nxt(n + 2), ptr(n + 1, 1), stack;
    iota(nxt.begin(), nxt.end(), 0);
    for (int s : roots) {
        if (nextFree(nxt, s) != s) continue;
        nxt[s] = s + 1;
        stack.push_back(s);
        int before = order.size();
        while (!stack.empty()) {
            int u = stack.back();
            int v = nextFree(nxt, ptr[u]);
            if (v > n) {
                order.push_back(u);  // viz: finish
                stack.pop_back();
                continue;
            }
            ptr[u] = v + 1;
            if (!binary_search(bad[u].begin(), bad[u].end(), v)) {
                nxt[v] = v + 1;  // viz: take
                stack.push_back(v);
            }
        }
        sizes.push_back(order.size() - before);
    }
}

// blocked holds pairs (u, v): village v cannot hear u. Return {parties, heralds, biggest}.
array<int, 3> hornGroups(int n, const vector<pair<int, int>>& blocked) {
    vector<vector<int>> out(n + 1), into(n + 1);
    for (auto [u, v] : blocked) {
        out[u].push_back(v);
        into[v].push_back(u);
    }
    for (int i = 1; i <= n; i++) {
        sort(out[i].begin(), out[i].end());
        sort(into[i].begin(), into[i].end());
    }
    vector<int> roots(n), order, sizes, second, parties;
    iota(roots.begin(), roots.end(), 1);
    searchAll(n, out, roots, order, sizes);
    reverse(order.begin(), order.end());
    searchAll(n, into, order, second, parties);
    vector<int> reached, one;
    searchAll(n, out, {order.front()}, reached, one);
    int biggest = *max_element(parties.begin(), parties.end());
    int heralds = (int)reached.size() == n ? parties.front() : 0;
    return {(int)parties.size(), heralds, biggest};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> blocked(m);
    for (auto& [u, v] : blocked) cin >> u >> v;
    auto a = hornGroups(n, blocked);
    cout << a[0] << ' ' << a[1] << ' ' << a[2] << '\n';
    return 0;
}
