#include <bits/stdc++.h>
using namespace std;

struct Forest {
    struct Node {
        int left = 0, right = 0;
        long long m = 0, b = 0, lazy = 0;
    };
    vector<Node> t{Node()};
    vector<long long> xs;
    void add(int node, long long value) {
        if (!node) return;
        t[node].b += value;
        t[node].lazy += value;
    }
    void push(int node) {
        if (!t[node].lazy) return;
        add(t[node].left, t[node].lazy);
        add(t[node].right, t[node].lazy);
        t[node].lazy = 0;
    }
    int insert(int node, int lo, int hi, long long m, long long b) {
        if (!node) {
            t.push_back(Node());
            t.back().m = m;
            t.back().b = b;
            return (int)t.size() - 1;
        }
        push(node);
        int mid = (lo + hi) / 2;
        if (m * xs[mid] + b < t[node].m * xs[mid] + t[node].b) {
            swap(m, t[node].m);
            swap(b, t[node].b);
        }
        if (lo < hi) {
            if (m * xs[lo] + b < t[node].m * xs[lo] + t[node].b) {
                int child = insert(t[node].left, lo, mid, m, b);
                t[node].left = child;
            } else if (m * xs[hi] + b < t[node].m * xs[hi] + t[node].b) {
                int child = insert(t[node].right, mid + 1, hi, m, b);
                t[node].right = child;
            }
        }
        return node;
    }
    int merge(int a, int c, int lo, int hi) {
        if (!a || !c) return a ? a : c;
        push(a);
        push(c);
        if (lo < hi) {
            int mid = (lo + hi) / 2;
            int l = merge(t[a].left, t[c].left, lo, mid);
            t[a].left = l;
            int r = merge(t[a].right, t[c].right, mid + 1, hi);
            t[a].right = r;
        }
        return insert(a, lo, hi, t[c].m, t[c].b);
    }
    long long ask(int node, int at) {
        long long x = xs[at], best = 1000000000000000000LL;
        int lo = 0, hi = (int)xs.size() - 1;
        while (node) {
            push(node);
            best = min(best, t[node].m * x + t[node].b);
            if (lo == hi) break;
            int mid = (lo + hi) / 2;
            if (at <= mid) {
                node = t[node].left;
                hi = mid;
            } else {
                node = t[node].right;
                lo = mid + 1;
            }
        }
        return best;
    }
};

long long desiltCost(int n, const vector<int>& parent, const vector<long long>& w, const vector<long long>& s,
                     const vector<long long>& g) {
    Forest f;
    f.xs.assign(w.begin() + 1, w.end());
    sort(f.xs.begin(), f.xs.end());
    f.xs.erase(unique(f.xs.begin(), f.xs.end()), f.xs.end());
    int size = f.xs.size();
    vector<long long> below(n + 1, 0), dp(n + 1, 0);
    vector<int> root(n + 1, 0);
    vector<vector<int>> kids(n + 1);
    for (int i = 2; i <= n; i++) kids[parent[i]].push_back(i);
    for (int v = n; v >= 1; v--) {
        int tree = 0;
        for (int c : kids[v]) {
            f.add(root[c], below[v] - dp[c]);
            tree = f.merge(tree, root[c], 0, size - 1);
        }
        tree = f.insert(tree, 0, size - 1, s[v], g[v] + below[v]);
        root[v] = tree;
        dp[v] = f.ask(tree, lower_bound(f.xs.begin(), f.xs.end(), w[v]) - f.xs.begin());  // viz: junction
        if (v > 1) below[parent[v]] = (int)(unsigned)(below[parent[v]] + dp[v]);
    }
    return dp[1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> parent(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    vector<long long> w(n + 1, 0), s(n + 1, 0), g(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> w[i];
    for (int i = 1; i <= n; i++) cin >> s[i];
    for (int i = 1; i <= n; i++) cin >> g[i];
    cout << desiltCost(n, parent, w, s, g) << '\n';
    return 0;
}
