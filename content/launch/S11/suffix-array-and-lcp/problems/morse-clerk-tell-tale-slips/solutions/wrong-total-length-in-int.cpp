#include <bits/stdc++.h>
using namespace std;

void build(const vector<int>& s, vector<int>& sa, vector<int>& rk, vector<int>& lcp) {
    int n = s.size(), m = 256;
    for (int x : s) if (x >= m) m = x + 1;
    sa.assign(n, 0);
    rk.assign(n, 0);
    lcp.assign(n, 0);
    vector<int> tmp(n), c(max(n, m), 0);
    for (int i = 0; i < n; i++) c[rk[i] = s[i]]++;
    for (int i = 1; i < m; i++) c[i] += c[i - 1];
    for (int i = n - 1; i >= 0; i--) sa[--c[rk[i]]] = i;
    for (int k = 1;; k *= 2) {
        int p = 0;
        for (int i = max(0, n - k); i < n; i++) tmp[p++] = i;
        for (int i = 0; i < n; i++) if (sa[i] >= k) tmp[p++] = sa[i] - k;
        fill(c.begin(), c.end(), 0);
        for (int i = 0; i < n; i++) c[rk[i]]++;
        for (int i = 1; i < m; i++) c[i] += c[i - 1];
        for (int i = n - 1; i >= 0; i--) sa[--c[rk[tmp[i]]]] = tmp[i];
        tmp = rk;
        rk[sa[0]] = 0;
        p = 0;
        for (int i = 1; i < n; i++) {
            int a = sa[i - 1], b = sa[i];
            if (tmp[a] != tmp[b] || (a + k < n ? tmp[a + k] : -1) != (b + k < n ? tmp[b + k] : -1)) p++;
            rk[b] = p;
        }
        m = p + 1;
        if (m == n) break;
    }
    for (int i = 0, h = 0; i < n; i++) {
        if (rk[i] == 0) { h = 0; continue; }
        int j = sa[rk[i] - 1];
        while (i + h < n && j + h < n && s[i + h] == s[j + h]) h++;
        lcp[rk[i]] = h;
        if (h) h--;
    }
}

struct Node {
    int depth, full, branches, had;
};

pair<long long, long long> tellTaleWords(const string& s) {
    int n = s.size();
    vector<int> t(n), sa, rk, lcp;
    for (int i = 0; i < n; i++) t[i] = s[i] - 'a';
    build(t, sa, rk, lcp);
    long long words = 0, length = 0;
    auto close = [&](const Node& node) {
        long long here = (long long)node.branches * __builtin_popcount(node.full) - node.had;
        words += here;
        length += here * (node.depth + 2);
    };
    auto attach = [](Node& node, int mask, int deep) {
        node.full |= mask;
        if (deep > node.depth) {
            node.branches++;
            node.had += __builtin_popcount(mask);
        }
    };
    vector<Node> st{{0, 0, 0, 0}};
    for (int p = 1; p <= n; p++) {
        int i = sa[p - 1];
        int mask = i ? 1 << t[i - 1] : 0, deep = n - i;
        int common = p < n ? lcp[p] : 0;
        while (st.back().depth > common) {
            Node node = st.back();
            st.pop_back();
            attach(node, mask, deep);
            close(node);
            deep = node.depth;
            mask = node.full;
        }
        if (st.back().depth < common) st.push_back({common, 0, 0, 0});
        attach(st.back(), mask, deep);  // viz: join
    }
    for (int c : t) st[0].full |= 1 << c;
    close(st[0]);
    return {words, (int)length};
}

int main() {
    string s;
    cin >> s;
    auto [words, length] = tellTaleWords(s);
    cout << words << ' ' << length << '\n';
    return 0;
}
