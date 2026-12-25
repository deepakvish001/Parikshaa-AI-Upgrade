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

long long countReturning(const string& s, int g) {
    int n = s.size();
    vector<int> sa, rk, lcp;
    build(s, sa, rk, lcp);
    lcp.push_back(0);
    {
        long long found = 0;
        for (int p = 1; p < n; p++) {
            int fits = min(lcp[p], abs(sa[p] - sa[p - 1]) - g);
            found += max(0, fits - lcp[p - 1]);
        }
        return found;
    }
    vector<array<int, 3>> st = {{0, n, 0}};
    long long total = 0;
    for (int p = 1; p <= n; p++) {
        int depth = lcp[p], low = sa[p - 1], high = sa[p - 1];
        while (st.back()[0] > depth) {
            array<int, 3> node = st.back();
            st.pop_back();
            low = min(low, node[1]);
            high = max(high, node[2]);
            int outer = max(depth, st.back()[0]);
            int fits = min(node[0], high - low - g);
            total += max(0, fits - outer);  // viz: close
        }
        if (st.back()[0] == depth) {
            st.back()[1] = min(st.back()[1], low);
            st.back()[2] = max(st.back()[2], high);
        } else {
            st.push_back({depth, low, high});  // viz: open
        }
    }
    return total;
}

int main() {
    string s;
    int g;
    cin >> s >> g;
    cout << countReturning(s, g) << '\n';
    return 0;
}
