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

long long countRuns(const string& s, int k) {
    int n = s.size();
    if (k > n) return 0;
    vector<int> sa, rk, lcp;
    build(s, sa, rk, lcp);
    lcp.push_back(0);
    deque<int> window;
    long long total = 0;
    for (int right = 0; right < n; right++) {
        if (right > 0) {
            while (!window.empty() && lcp[window.back()] >= lcp[right]) window.pop_back();
            window.push_back(right);
        }
        int left = right - k + 1;
        if (left < 0) continue;
        int shared = n - sa[left];
        if (k > 1) {
            while (window.front() <= left) window.pop_front();
            shared = lcp[window.front()];
        }
        int outside = max(lcp[left], lcp[right + 1]);
        total += max(0, shared - outside);  // viz: block
    }
    return total;
}

int main() {
    string s;
    int k;
    cin >> s >> k;
    cout << countRuns(s, k) << '\n';
    return 0;
}
