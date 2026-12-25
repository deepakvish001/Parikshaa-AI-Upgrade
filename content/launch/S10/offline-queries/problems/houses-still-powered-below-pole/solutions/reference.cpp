#include <bits/stdc++.h>
using namespace std;

// poles are 1..n. parent, strength and houses have index 0 unused.
vector<int> poweredHouses(const vector<int>& parent, const vector<int>& strength, const vector<int>& houses, const vector<int>& vs, const vector<int>& ws) {
    int n = houses.size() - 1, q = vs.size();
    vector<int> sz(n + 1, 1), tin(n + 1, 1), nextFree(n + 1, 2), tree(n + 2, 0), top(n + 1), lines, order(q), answer(q, 0);
    for (int i = n; i >= 2; i--) sz[parent[i]] += sz[i];
    for (int i = 2; i <= n; i++) {
        tin[i] = nextFree[parent[i]];
        nextFree[parent[i]] += sz[i];
        nextFree[i] = tin[i] + 1;
        lines.push_back(i);
    }
    auto add = [&](int i, int x) {
        for (; i <= n; i += i & -i) tree[i] += x;
    };
    auto total = [&](int i) {
        int s = 0;
        for (; i > 0; i -= i & -i) s += tree[i];
        return s;
    };
    auto reach = [&](int v) { return houses[v] + total(tin[v] + sz[v] - 1) - total(tin[v] - 1); };
    iota(top.begin(), top.end(), 0);
    auto find = [&](int x) {
        while (top[x] != x) {
            top[x] = top[top[x]];
            x = top[x];
        }
        return x;
    };
    sort(lines.begin(), lines.end(), [&](int a, int b) { return strength[a] > strength[b]; });
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) { return ws[a] > ws[b]; });
    size_t used = 0;
    for (int j : order) {
        while (used < lines.size() && strength[lines[used]] >= ws[j]) {
            int c = lines[used], p = parent[c];
            int x = reach(c);
            int t = find(p);
            add(tin[p], x);  // viz: join
            if (t > 1) add(tin[parent[t]], -x);
            top[c] = t;
            used++;
        }
        answer[j] = reach(vs[j]);  // viz: ask
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> parent(n + 1, 0), strength(n + 1, 0), houses(n + 1, 0), vs(q), ws(q);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int i = 2; i <= n; i++) cin >> strength[i];
    for (int i = 1; i <= n; i++) cin >> houses[i];
    for (int i = 0; i < q; i++) cin >> vs[i] >> ws[i];
    for (int x : poweredHouses(parent, strength, houses, vs, ws)) cout << x << '\n';
    return 0;
}
