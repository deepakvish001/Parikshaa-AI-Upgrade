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

long long countPhrases(const vector<string>& logs) {
    int m = logs.size();
    vector<int> text, owner, left;
    for (int i = 0; i < m; i++) {
        int len = logs[i].size();
        for (int j = 0; j <= len; j++) {
            text.push_back(j < len ? logs[i][j] : '{');
            owner.push_back(i);
            left.push_back(len - j);
        }
    }
    vector<int> sa, rk, lcp;
    build(text, sa, rk, lcp);
    int letters = text.size() - m, size = 1;
    while (size < m) size *= 2;
    vector<int> seen(2 * size, -1);
    auto stretchMin = [&](int lo, int hi) {
        int best = letters;
        for (lo += size, hi += size + 1; lo < hi; lo /= 2, hi /= 2) {
            if (lo & 1) best = min(best, seen[lo++]);
            if (hi & 1) best = min(best, seen[--hi]);
        }
        return best;
    };
    long long total = 0;
    vector<array<int, 4>> st{{0, 0, m, -1}};
    for (int p = 1; p <= letters; p++) {
        int last = owner[sa[p - 1]];
        seen[last + size] = p - 1;
        for (int node = (last + size) / 2; node; node /= 2) seen[node] = min(seen[2 * node], seen[2 * node + 1]);
        int common = 0;
        if (p < letters) common = min({lcp[p], left[sa[p - 1]], left[sa[p]]});  // viz: next
        int start = p - 1, lo = last, hi = last;
        while (st.back()[0] > common) {
            auto top = st.back();
            st.pop_back();
            start = top[1];
            lo = min(lo, top[2]);
            hi = max(hi, top[3]);
            if (hi > lo && stretchMin(lo, hi) >= start) total += top[0] - max(common, st.back()[0]);
        }
        if (st.back()[0] < common) st.push_back({common, start, lo, hi});
        else {
            st.back()[2] = min(st.back()[2], lo);
            st.back()[3] = max(st.back()[3], hi);
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    vector<string> logs(m);
    for (auto& s : logs) cin >> s;
    cout << countPhrases(logs) << '\n';
    return 0;
}
