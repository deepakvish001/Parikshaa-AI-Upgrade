#include <bits/stdc++.h>
using namespace std;

void build(const string& s, vector<int>& sa, vector<int>& rk, vector<int>& lcp) {
    int n = s.size(), m = 256;
    sa.assign(n, 0);
    rk.assign(n, 0);
    lcp.assign(n, 0);
    vector<int> tmp(n), c(max(n, 256), 0);
    for (int i = 0; i < n; i++) c[rk[i] = (unsigned char)s[i]]++;
    for (int i = 1; i < m; i++) c[i] += c[i - 1];
    for (int i = n - 1; i >= 0; i--) sa[--c[rk[i]]] = i;
    for (int k = 1;; k *= 2) {
        int p = 0;
        for (int i = n - k; i < n; i++) if (i >= 0) tmp[p++] = i;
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

vector<vector<int>> tables(const vector<int>& values) {
    vector<vector<int>> rows = {values};
    for (int half = 1; 2 * half <= (int)values.size(); half *= 2) {
        const vector<int>& last = rows.back();
        vector<int> row(last.size() - half);
        for (size_t i = 0; i < row.size(); i++) row[i] = min(last[i], last[i + half]);
        rows.push_back(row);
    }
    return rows;
}

// For each k: {first place, length} of entry k, or {-1, -1}.
vector<pair<int, int>> lookUp(const string& s, const vector<long long>& ks) {
    int n = s.size(), q = ks.size();
    vector<int> sa, rk, lcp;
    build(s, sa, rk, lcp);
    auto low = tables(lcp), start = tables(sa);
    vector<vector<int>> on(n + 2), off(n + 2);
    for (int p = 0; p < n; p++) {
        on[lcp[p] + 1].push_back(p);
        off[n - sa[p] + 1].push_back(p);
    }
    vector<int> order(q), tree(n + 1, 0);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) { return ks[a] < ks[b]; });
    vector<pair<int, int>> answers(q, {-1, -1});
    auto change = [&](int p, int by) {
        for (p++; p <= n; p += p & -p) tree[p] += by;
    };
    int alive = 0, at = 0;
    long long before = 0;
    for (int length = 1; length <= n; length++) {
        for (int p : on[length]) change(p, 1), alive++;
        for (int p : off[length]) change(p, -1), alive--;
        while (at < q && (int)ks[order[at]] <= before + alive) {
            int need = ks[order[at]] - before, p = 0;
            for (int step = 1 << 16; step > 0; step /= 2)
                if (p + step <= n && tree[p + step] < need) p += step, need -= tree[p];
            int end = p + 1;
            for (int b = (int)low.size() - 1; b >= 0; b--)
                if (end < (int)low[b].size() && low[b][end] >= length) end += 1 << b;
            int level = __lg(end - p);
            int first = min(start[level][p], start[level][end - (1 << level)]);
            answers[order[at]] = {first + 1, length};  // viz: answer
            at++;
        }
        before += alive;  // viz: length
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    int q;
    cin >> s >> q;
    vector<long long> ks(q);
    for (long long& k : ks) cin >> k;
    for (auto [place, length] : lookUp(s, ks)) {
        if (place < 0) cout << -1 << '\n';
        else cout << place << ' ' << length << '\n';
    }
    return 0;
}
