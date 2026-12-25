#include <bits/stdc++.h>
using namespace std;

struct Node { int left, right, first, last, gap; };
vector<Node> t(1);

int single(int lo, int hi, int pos) {
    int id = t.size();
    t.push_back({0, 0, pos, pos, 0});
    if (lo < hi) {
        int mid = (lo + hi) / 2;
        int child = pos <= mid ? single(lo, mid, pos) : single(mid + 1, hi, pos);
        if (pos <= mid) t[id].left = child;
        else t[id].right = child;
    }
    return id;
}

int unite(int a, int b) {
    if (!a) return b;
    if (!b) return a;
    if (!t[a].left && !t[a].right) return a;
    int l = unite(t[a].left, t[b].left);
    int r = unite(t[a].right, t[b].right);
    Node& x = t[a];
    x.left = l;
    x.right = r;
    if (l && r) {
        x.first = t[l].first;
        x.last = t[r].last;
        x.gap = max({t[l].gap, t[r].gap, t[r].first - t[l].last});
    } else {
        const Node& c = t[l ? l : r];
        x.first = c.first;
        x.last = c.last;
        x.gap = c.gap;
    }
    return a;
}

// Return the number of different words that are inside every stretch of k letters.
long long countWords(int n, int k, const string& s) {
    vector<array<int, 26>> edges(1);
    edges[0].fill(0);
    vector<int> link = {-1}, length = {0}, prefix;
    int last = 0;
    for (char ch : s) {
        int c = ch - 'a';
        int cur = length.size();
        edges.push_back({});
        length.push_back(length[last] + 1);
        link.push_back(0);
        int p = last;
        for (; p >= 0 && !edges[p][c]; p = link[p]) edges[p][c] = cur;
        if (p >= 0) {
            int q = edges[p][c];
            if (length[q] == length[p] + 1) {
                link[cur] = q;
            } else {
                int clone = length.size();
                array<int, 26> copy = edges[q];
                edges.push_back(copy);
                length.push_back(length[p] + 1);
                link.push_back(link[q]);
                for (; p >= 0 && edges[p][c] == q; p = link[p]) edges[p][c] = clone;
                link[q] = link[cur] = clone;
            }
        }
        last = cur;
        prefix.push_back(cur);
    }
    int states = length.size();
    vector<int> tree(states, 0);
    for (int pos = 1; pos <= n; pos++) tree[prefix[pos - 1]] = single(1, n, pos);
    vector<vector<int>> buckets(n + 1);
    for (int v = 1; v < states; v++) buckets[length[v]].push_back(v);
    long long total = 0;
    for (int size = n; size > 0; size--) {
        for (int v : buckets[size]) {
            const Node x = t[tree[v]];
            int shortest = length[link[v]] + 1;
            int longest = min({size, k - x.gap + 1, x.last - n + k});
            if (x.first <= k && longest >= shortest) total += longest - shortest + 1;
            int up = link[v];
            tree[up] = unite(tree[up], tree[v]);  // viz: state
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    string s;
    cin >> n >> k >> s;
    cout << countWords(n, k, s) << '\n';
    return 0;
}
