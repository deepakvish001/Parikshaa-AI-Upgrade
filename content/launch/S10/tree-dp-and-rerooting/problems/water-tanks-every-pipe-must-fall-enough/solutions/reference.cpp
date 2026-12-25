#include <bits/stdc++.h>
using namespace std;

struct Heaps {
    vector<long long> key;
    vector<int> size, left, right, rank;
    Heaps(int n) : key(n + 1), size(n + 1), left(n + 1), right(n + 1), rank(n + 1) {}
    // leftist max-heap: the result has the largest key on top
    int join(int x, int y) {
        if (!x) return y;
        if (!y) return x;
        if (key[x] < key[y]) swap(x, y);
        right[x] = join(right[x], y);
        if (rank[left[x]] < rank[right[x]]) swap(left[x], right[x]);
        rank[x] = rank[right[x]] + 1;
        return x;
    }
};

// parent[i] and drop[i] are for tank i + 2; a[i] and w[i] for tank i + 1. Return the smallest cost.
long long tankCost(int n, const vector<int>& a, const vector<int>& w, const vector<int>& parent, const vector<int>& drop) {
    vector<long long> deep(n + 1, 0);
    for (int i = 2; i <= n; i++) deep[i] = deep[parent[i - 2]] + drop[i - 2];
    Heaps h(n);
    vector<int> top(n + 1, 0);
    long long total = 0;
    for (int v = n; v >= 1; v--) {
        long long height = a[v - 1] + deep[v];
        h.key[v] = height;
        h.size[v] = 2 * w[v - 1];
        h.rank[v] = 1;
        int heap = h.join(top[v], v);
        int need = w[v - 1];
        while (need) {
            int take = min(need, h.size[heap]);
            total += take * (h.key[heap] - height);  // viz: cut
            need -= take;
            h.size[heap] -= take;
            if (!h.size[heap]) heap = h.join(h.left[heap], h.right[heap]);
        }
        if (v > 1) {
            int p = parent[v - 2];
            top[p] = h.join(top[p], heap);  // viz: give
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n), w(n), parent(n - 1), drop(n - 1);
    for (int& x : a) cin >> x;
    for (int& x : w) cin >> x;
    for (int& x : parent) cin >> x;
    for (int& x : drop) cin >> x;
    cout << tankCost(n, a, w, parent, drop) << '\n';
    return 0;
}
