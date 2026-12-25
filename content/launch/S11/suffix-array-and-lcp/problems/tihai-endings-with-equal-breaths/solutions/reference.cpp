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

struct Matcher {
    vector<int> rk;
    vector<vector<int>> table;
    Matcher(const string& s) {
        vector<int> t(s.begin(), s.end()), sa, lcp;
        build(t, sa, rk, lcp);
        table.push_back(lcp);
        for (int half = 1; 2 * half <= (int)s.size(); half *= 2) {
            vector<int> row(table.back().size() - half);
            for (int i = 0; i < (int)row.size(); i++) row[i] = min(table.back()[i], table.back()[i + half]);
            table.push_back(row);
        }
    }
    int ask(int i, int j) const {
        int a = rk[i], b = rk[j];
        if (a > b) swap(a, b);
        int k = __lg(b - a);
        return min(table[k][a + 1], table[k][b - (1 << k) + 1]);
    }
};

long long countThrice(int g, const string& s) {
    int n = s.size();
    Matcher ahead(s), behind(string(s.rbegin(), s.rend()));
    long long total = 0;
    for (long long size = 1; 3 * size + 2LL * g <= n; size++) {
        int d = size + g;
        for (int c = 0; c < n - 2 * d; c += size) {
            int a = c + d, b = c + 2 * d;  // viz: check
            if (s[c] != s[a] || s[c] != s[b]) continue;
            int forward = min(ahead.ask(c, a), ahead.ask(a, b));
            int back = min(behind.ask(n - 1 - c, n - 1 - a), behind.ask(n - 1 - a, n - 1 - b));
            int low = max((int)(c - size + 1), c - back + 1);
            int high = min(c, (int)(c + forward - size));
            if (high >= low) total += high - low + 1;
        }
    }
    return total;
}

int main() {
    int g;
    string s;
    cin >> g >> s;
    cout << countThrice(g, s) << '\n';
    return 0;
}
