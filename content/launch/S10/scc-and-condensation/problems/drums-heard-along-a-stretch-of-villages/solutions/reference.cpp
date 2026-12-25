#include <bits/stdc++.h>
using namespace std;

int unvisitedFrom(vector<int>& skip, int x) {
    while (skip[x] != x) x = skip[x] = skip[skip[x]];
    return x;
}
// The drum of village i is heard in l[i]..r[i] (index 0 is not used). Return {parties, biggest}.
pair<int, int> drumGroups(int n, const vector<int>& l, const vector<int>& r) {
    vector<int> skip(n + 2), finished, work;
    iota(skip.begin(), skip.end(), 0);
    for (int start = 1; start <= n; start++) {
        if (unvisitedFrom(skip, start) != start) continue;
        skip[start] = start + 1;
        work.push_back(start);
        while (!work.empty()) {
            int u = work.back();
            int v = unvisitedFrom(skip, l[u]);
            if (v <= r[u]) {
                skip[v] = v + 1;
                work.push_back(v);
            } else {
                finished.push_back(u);
                work.pop_back();
            }
        }
    }
    vector<int> byLeft(n), place(n + 1), upto(n + 1, 0);
    iota(byLeft.begin(), byLeft.end(), 1);
    stable_sort(byLeft.begin(), byLeft.end(), [&](int a, int b) { return l[a] < l[b]; });
    int leaves = 1;
    while (leaves < n) leaves *= 2;
    vector<int> tree(2 * leaves, 0);
    for (int p = 0; p < n; p++) {
        place[byLeft[p]] = p;
        tree[leaves + p] = r[byLeft[p]];
    }
    for (int node = leaves - 1; node > 0; node--) tree[node] = max(tree[2 * node], tree[2 * node + 1]);
    for (int i = 1; i <= n; i++) upto[l[i]]++;
    for (int x = 1; x <= n; x++) upto[x] += upto[x - 1];
    vector<char> taken(n + 1, 0);
    auto take = [&](int i) {
        taken[i] = 1;
        int node = leaves + place[i];
        tree[node] = 0;
        for (node /= 2; node > 0; node /= 2) tree[node] = max(tree[2 * node], tree[2 * node + 1]);
    };
    vector<int> size, todo;
    for (int k = n - 1; k >= 0; k--) {
        int start = finished[k];
        if (taken[start]) continue;
        take(start);
        size.push_back(0);
        todo.push_back(start);
        while (!todo.empty()) {
            int x = todo.back();
            todo.pop_back();
            size.back()++;  // viz: join
            while (tree[1] >= x) {
                int node = 1;
                while (node < leaves) {
                    node *= 2;
                    if (tree[node] < x) node++;
                }
                if (node - leaves >= upto[x]) break;
                int i = byLeft[node - leaves];
                take(i);
                todo.push_back(i);
            }
        }
    }
    return {(int)size.size(), *max_element(size.begin(), size.end())};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> l(n + 1), r(n + 1);
    for (int i = 1; i <= n; i++) cin >> l[i] >> r[i];
    auto [parties, biggest] = drumGroups(n, l, r);
    cout << parties << ' ' << biggest << '\n';
    return 0;
}
