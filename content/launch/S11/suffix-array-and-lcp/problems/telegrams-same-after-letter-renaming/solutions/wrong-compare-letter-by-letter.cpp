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

long long countShapes(const string& s) {
    int n = s.size();
    vector<int> back(n, 0), last(128, -1);
    for (int i = 0; i < n; i++) {
        if (last[s[i]] >= 0) back[i] = i - last[s[i]];
        last[s[i]] = i;
    }
    vector<int> sa, rk, lcp;
    build(back, sa, rk, lcp);
    vector<vector<int>> table{lcp};
    for (int half = 1; 2 * half <= n; half *= 2) {
        vector<int> row(table.back().size() - half);
        for (int i = 0; i < (int)row.size(); i++) row[i] = min(table.back()[i], table.back()[i + half]);
        table.push_back(row);
    }
    vector<vector<int>> first(n);
    vector<int> seen(128, -1);
    for (int i = n - 1; i >= 0; i--) {
        seen[s[i]] = i;
        for (char c = 'a'; c <= 'j'; c++)
            if (seen[c] >= 0) first[i].push_back(seen[c] - i);
        sort(first[i].begin(), first[i].end());
    }
    auto raw = [&](int i, int j) {
        int a = rk[i], b = rk[j];
        if (a > b) swap(a, b);
        int level = __lg(b - a);
        return min(table[level][a + 1], table[level][b - (1 << level) + 1]);
    };
    auto code = [&](int i, int t) { return binary_search(first[i].begin(), first[i].end(), t) ? 0 : back[i + t]; };
    auto same = [&](int i, int j) {
        int size = n - max(i, j), k = 0;
        while (k < size && code(i, k) == code(j, k)) k++;
        return k;
        size_t x = 0, y = 0;
        while (x < first[i].size() || y < first[j].size()) {
            int a = x < first[i].size() ? first[i][x] : n;
            int b = y < first[j].size() ? first[j][y] : n;
            int t = min(a, b);
            x += a == t;
            y += b == t;
            if (t >= size) break;
            if (k < t) {
                int got = raw(i + k, j + k);
                if (got < t - k) return min(k + got, size);
            }
            if ((a == t ? 0 : back[i + t]) != (b == t ? 0 : back[j + t])) return t;
            k = t + 1;
        }
        if (k < size) k += raw(i + k, j + k);
        return min(k, size);
    };
    vector<int> starts(n);
    for (int i = 0; i < n; i++) starts[i] = i;
    stable_sort(starts.begin(), starts.end(), [&](int i, int j) {
        if (i == j) return false;
        int k = same(i, j);
        if (k == n - max(i, j)) return i > j;
        return code(i, k) < code(j, k);
    });
    long long total = 0;
    for (int p = 0; p < n; p++) {
        int shared = p ? same(starts[p - 1], starts[p]) : 0;
        total += n - starts[p] - shared;  // viz: add
    }
    return total;
}

int main() {
    string s;
    cin >> s;
    cout << countShapes(s) << '\n';
    return 0;
}
