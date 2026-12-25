#include <bits/stdc++.h>
using namespace std;

struct Sam {
    // State 0 is the empty pattern. ends[i]: state of the prefix ending at i. order: states by length.
    vector<array<int, 26>> nxt;
    vector<int> len, link, ends, order;
    int add(int length, int up) {
        nxt.push_back({});
        len.push_back(length);
        link.push_back(up);
        return (int)len.size() - 1;
    }
    explicit Sam(const string& s) {
        int n = s.size(), last = add(0, -1);
        nxt.reserve(2 * n + 2);
        for (char ch : s) {
            int c = ch - 'a', cur = add(len[last] + 1, 0), p = last;
            while (p >= 0 && !nxt[p][c]) nxt[p][c] = cur, p = link[p];
            if (p >= 0) {
                int q = nxt[p][c];
                if (len[q] == len[p] + 1) {
                    link[cur] = q;
                } else {
                    int clone = add(len[p] + 1, link[q]);
                    nxt[clone] = nxt[q];
                    while (p >= 0 && nxt[p][c] == q) nxt[p][c] = clone, p = link[p];
                    link[q] = link[cur] = clone;
                }
            }
            ends.push_back(cur);
            last = cur;
        }
        vector<int> start(n + 2, 0);
        for (int l : len) start[l + 1]++;
        for (int i = 1; i <= n + 1; i++) start[i] += start[i - 1];
        order.resize(len.size());
        for (int v = 0; v < (int)len.size(); v++) order[start[len[v]]++] = v;
    }
};

// a[i] is the probe length of the site at s[i]. Return the number of pairs.
long long bondingPairs(const string& s, const vector<int>& a) {
    int n = s.size();
    Sam sam(string(s.rbegin(), s.rend()));
    int m = sam.len.size();
    vector<int> probe(m, 0), weight(m, 0), heavy(m, 0), start(m, 0), unused(m), line(n);
    vector<vector<int>> kids(m);
    for (int j = 0; j < n; j++) probe[sam.ends[j]] = a[n - 1 - j], weight[sam.ends[j]] = 1;
    unused = weight;
    for (int i = m - 1; i > 0; i--) weight[sam.link[sam.order[i]]] += weight[sam.order[i]];
    for (int i = 1; i < m; i++) {
        int v = sam.order[i], up = sam.link[v];
        kids[up].push_back(v);
        if (!heavy[up] || weight[v] > weight[heavy[up]]) heavy[up] = v;
        start[v] = unused[up];
        unused[up] += weight[v];
        unused[v] += start[v];
        if (probe[v]) line[start[v]] = probe[v];
    }
    vector<int> tree(n + 1, 0), stored;
    long long pairs = 0;
    auto add = [&](int x, int delta) {
        for (; x <= n; x += x & -x) tree[x] += delta;
    };
    for (int i = 1; i < m; i++) {
        int top = sam.order[i];
        if (sam.link[top] && heavy[sam.link[top]] == top) continue;
        vector<int> path = {top};
        while (heavy[path.back()]) path.push_back(heavy[path.back()]);
        stored.clear();
        for (int p = (int)path.size() - 1; p >= 0; p--) {
            int v = path[p], depth = sam.len[v];
            auto join = [&](const int* from, const int* to) {
                for (const int* x = from; x < to; x++)
                    for (int at = max(0, depth - *x); at; at &= at - 1) pairs += tree[at];
                for (const int* x = from; x < to; x++)
                    if (*x < depth) add(*x, 1), stored.push_back(*x);  // viz: group
            };
            if (probe[v]) join(&probe[v], &probe[v] + 1);
            for (int c : kids[v])
                if (c != heavy[v]) join(&line[start[c]], &line[start[c]] + weight[c]);
        }
        for (int x : stored) add(x, -1);
    }
    return pairs;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << bondingPairs(s, a) << '\n';
    return 0;
}
