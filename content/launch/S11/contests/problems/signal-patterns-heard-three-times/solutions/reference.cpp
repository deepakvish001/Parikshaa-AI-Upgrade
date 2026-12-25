#include <bits/stdc++.h>
using namespace std;

static vector<vector<int>> tree_;

static int longestFit(int n, int left, int right) {
    vector<int> nodes;
    for (int a = left + n, b = right + n; a < b; a >>= 1, b >>= 1) {
        if (a & 1) nodes.push_back(a++);
        if (b & 1) nodes.push_back(--b);
    }
    int first = n, last = 0;
    for (int v : nodes) {
        first = min(first, tree_[v].front());
        last = max(last, tree_[v].back());
    }
    int middle = (first + last) / 2, best = 0;
    for (int v : nodes) {
        const vector<int>& node = tree_[v];
        size_t j = upper_bound(node.begin(), node.end(), middle) - node.begin();
        if (j) best = max(best, node[j - 1] - first);
        if (j < node.size()) best = max(best, last - node[j]);
    }
    return best;
}

long long cleanPatterns(const string& s) {
    int n = s.size();
    vector<int> rk(n), sa(n), fresh(n), lcp(n + 1, 0);
    for (int i = 0; i < n; i++) rk[i] = s[i];
    long long base = max(n, 128) + 1;
    vector<long long> key(n);
    for (int k = 1;; k *= 2) {
        for (int i = 0; i < n; i++) key[i] = (rk[i] * base + (i + k < n ? rk[i + k] + 1 : 0)) * n + i;
        sort(key.begin(), key.end());
        for (int i = 0; i < n; i++) sa[i] = key[i] % n;
        fresh[sa[0]] = 0;
        for (int i = 1; i < n; i++) fresh[sa[i]] = fresh[sa[i - 1]] + (key[i] / n != key[i - 1] / n);
        rk = fresh;
        if (rk[sa[n - 1]] == n - 1) break;
    }
    for (int i = 0, same = 0; i < n; i++) {
        if (rk[i] == 0) { same = 0; continue; }
        int j = sa[rk[i] - 1];
        while (i + same < n && j + same < n && s[i + same] == s[j + same]) same++;
        lcp[rk[i]] = same;
        if (same) same--;
    }
    tree_.assign(2 * n, {});
    for (int i = 0; i < n; i++) tree_[n + i] = {sa[i]};
    for (int i = n - 1; i > 0; i--) {
        tree_[i].resize(tree_[2 * i].size() + tree_[2 * i + 1].size());
        merge(tree_[2 * i].begin(), tree_[2 * i].end(), tree_[2 * i + 1].begin(), tree_[2 * i + 1].end(), tree_[i].begin());
    }
    long long total = 0;
    vector<pair<int, int>> st = {{0, 0}};
    for (int i = 1; i <= n; i++) {
        int left = i - 1;
        while (st.back().first > lcp[i]) {
            int depth = st.back().first;
            left = st.back().second;
            st.pop_back();
            int parent = max(lcp[i], st.back().first);
            int fit = i - left >= 3 ? longestFit(n, left, i) : 0;
            total += max(0, min(depth, fit) - parent);  // viz: range
        }
        if (st.back().first < lcp[i]) st.push_back({lcp[i], left});
    }
    return total;
}

int main() {
    string s;
    cin >> s;
    cout << cleanPatterns(s) << '\n';
    return 0;
}
