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
        if (m == n || k >= 64) break;
    }
    for (int i = 0, h = 0; i < n; i++) {
        if (rk[i] == 0) { h = 0; continue; }
        int j = sa[rk[i] - 1];
        while (i + h < n && j + h < n && s[i + h] == s[j + h]) h++;
        lcp[rk[i]] = h;
        if (h) h--;
    }
}

long long countPieces(const string& s, int lo, int hi) {
    int n = s.size();
    vector<int> air(n + 1, 0), first(n), last(n), sa, rk, lcp;
    for (int i = 0; i < n; i++) air[i + 1] = air[i] + (s[i] == '-' ? 3 : 1);
    for (int i = 0, a = 0, b = 0; i < n; i++) {
        a = max(a, i);
        while (a < n && air[a] - air[i] < lo) a++;
        first[i] = air[a] - air[i] < lo ? n + 1 : a - i;
        b = max(b, i);
        while (b < n && air[b + 1] - air[i] <= hi) b++;
        last[i] = b - i;
    }
    build(s, sa, rk, lcp);
    long long total = 0;
    for (int p = 0; p < n; p++) {
        int start = sa[p];
        int low = max(first[start] - 1, lcp[p]);
        total += max(0, last[start] - low);  // viz: add
    }
    return total;
}

int main() {
    string s;
    int lo, hi;
    cin >> s >> lo >> hi;
    cout << countPieces(s, lo, hi) << '\n';
    return 0;
}
