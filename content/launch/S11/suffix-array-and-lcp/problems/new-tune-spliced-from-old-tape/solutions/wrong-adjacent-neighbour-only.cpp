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

int fewestPieces(const string& tape, const string& tune) {
    string whole = tape + "#" + string(tape.rbegin(), tape.rend()) + "$" + tune;
    int total = whole.size(), m = tune.size(), begin = total - m;
    vector<int> sa, rk, lcp, match(m, 0);
    build(whole, sa, rk, lcp);
    for (int p = 0, common = 0; p < total; p++) {
        common = p > 0 && sa[p - 1] < begin ? lcp[p] : 0;
        if (sa[p] < begin) common = total;
        else match[sa[p] - begin] = max(match[sa[p] - begin], common);
    }
    for (int p = total - 1, common = 0; p >= 0; p--) {
        common = p + 1 < total && sa[p + 1] < begin ? lcp[p + 1] : 0;
        if (sa[p] < begin) common = total;
        else match[sa[p] - begin] = max(match[sa[p] - begin], common);
        common = min(common, lcp[p]);
    }
    int pieces = 0, at = 0;
    while (at < m) {
        int start = at;
        if (match[start] == 0) return -1;
        at += match[start];  // viz: jump
        pieces++;
    }
    return pieces;
}

int main() {
    string tape, tune;
    cin >> tape >> tune;
    cout << fewestPieces(tape, tune) << '\n';
    return 0;
}
