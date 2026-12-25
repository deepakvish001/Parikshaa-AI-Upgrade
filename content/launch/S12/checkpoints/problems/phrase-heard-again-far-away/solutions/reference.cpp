#include <bits/stdc++.h>
using namespace std;

static vector<int> suffixOrder(const string& s, vector<int>& rk) {
    int n = s.size();
    vector<int> order(n), fresh(n);
    rk.assign(n, 0);
    for (int i = 0; i < n; i++) order[i] = i, rk[i] = s[i];
    for (int step = 1;; step *= 2) {
        auto key = [&](int i) { return (long long)rk[i] * 100001 + (i + step < n ? rk[i + step] + 1 : 0); };
        sort(order.begin(), order.end(), [&](int a, int b) { return key(a) < key(b); });
        fresh[order[0]] = 0;
        for (int i = 1; i < n; i++) fresh[order[i]] = fresh[order[i - 1]] + (key(order[i]) != key(order[i - 1]));
        rk = fresh;
        if (rk[order[n - 1]] == n - 1) return order;
    }
}

static int findHead(vector<int>& head, int x) {
    while (head[x] != x) x = head[x] = head[head[x]];
    return x;
}

// queries holds (i, d) with i counted from 1.
vector<int> farEchoes(const string& s, const vector<pair<int, int>>& queries) {
    int n = s.size();
    vector<int> rk;
    vector<int> order = suffixOrder(s, rk);
    vector<vector<int>> links(n);
    int h = 0;
    for (int p = 0; p < n; p++) {
        if (rk[p] == 0) {
            h = 0;
            continue;
        }
        int other = order[rk[p] - 1];
        while (p + h < n && other + h < n && s[p + h] == s[other + h]) h++;
        links[h].push_back(rk[p]);
        if (h) h--;
    }
    int size = 2 * n - 1;
    vector<int> parent(size), depth(size, 0), low(size, 0), high(size, 0), head(n), top(n);
    for (int i = 0; i < size; i++) parent[i] = i;
    for (int p = 0; p < n; p++) low[rk[p]] = high[rk[p]] = p;
    for (int i = 0; i < n; i++) head[i] = top[i] = i;
    int node = n;
    for (int common = n - 1; common >= 0; common--) {
        for (int r : links[common]) {
            int a = findHead(head, r - 1), b = findHead(head, r);
            int x = top[a], y = top[b];
            parent[x] = parent[y] = node;
            depth[node] = common;  // viz: join
            low[node] = min(low[x], low[y]);
            high[node] = ::max(high[x], high[y]);
            head[b] = a;
            top[a] = node;
            node++;
        }
    }
    vector<vector<int>> up(1, parent);
    for (int bit = 1; (1 << bit) <= size; bit++) {
        vector<int> next_table(size);
        for (int v = 0; v < size; v++) next_table[v] = up.back()[up.back()[v]];
        up.push_back(next_table);
    }
    int root = size - 1;
    vector<int> answers;
    for (auto [i, d] : queries) {
        i--;
        int left = i - d, right = i + d;
        if (low[root] > left && high[root] < right) {
            answers.push_back(0);
            continue;
        }
        int v = rk[i];
        for (int bit = (int)up.size() - 1; bit >= 0; bit--) {
            int w = up[bit][v];
            if (low[w] > left && high[w] < right) v = w;
        }
        answers.push_back(depth[parent[v]]);  // viz: ask
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    int q;
    cin >> s >> q;
    vector<pair<int, int>> queries(q);
    for (auto& [i, d] : queries) cin >> i >> d;
    for (int x : farEchoes(s, queries)) cout << x << '\n';
    return 0;
}
