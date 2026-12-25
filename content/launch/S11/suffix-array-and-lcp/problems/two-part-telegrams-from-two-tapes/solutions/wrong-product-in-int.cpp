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

vector<long long> byFirstLetter(const string& s) {
    int n = s.size();
    vector<int> t(s.begin(), s.end()), sa, rk, lcp;
    build(t, sa, rk, lcp);
    vector<long long> found(26, 0);
    for (int p = 0; p < n; p++) {
        int i = sa[p];
        found[s[i] - 'a'] += n - i - lcp[p];  // viz: add
    }
    return found;
}

long long countTelegrams(const string& a, const string& b) {
    vector<long long> start = byFirstLetter(a);
    vector<long long> end = byFirstLetter(string(a.rbegin(), a.rend()));
    vector<long long> other = byFirstLetter(b);
    long long blocks = 0, total = 0;
    for (long long x : start) blocks += x;
    for (int c = 0; c < 26; c++) {
        if (!other[c]) continue;
        long long extends = end[c] ? end[c] - 1 : 0;
        total += (int)((unsigned)(blocks - extends) * (unsigned)other[c]) + extends;
    }
    return total;
}

int main() {
    string a, b;
    cin >> a >> b;
    cout << countTelegrams(a, b) << '\n';
    return 0;
}
