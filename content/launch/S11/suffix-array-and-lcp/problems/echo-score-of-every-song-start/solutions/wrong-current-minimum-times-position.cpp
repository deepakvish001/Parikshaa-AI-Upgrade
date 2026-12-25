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

vector<long long> echoScores(const string& s) {
    int n = s.size();
    vector<int> sa, rk, lcp;
    build(s, sa, rk, lcp);
    vector<long long> score(n, 0);
    vector<pair<int, int>> st;
    long long total = 0;
    auto take = [&](int value) {
        int many = 1;
        while (!st.empty() && st.back().first >= value) {
            total -= (long long)st.back().first * st.back().second;
            many += st.back().second;
            st.pop_back();
        }
        st.push_back({value, many});
        total += (long long)value * many;
    };
    for (int p = 1; p < n; p++) {
        take(lcp[p]);
        score[sa[p]] += (long long)st.back().first * p;  // viz: down
    }
    st.clear();
    total = 0;
    for (int p = n - 2; p >= 0; p--) {
        take(lcp[p + 1]);
        score[sa[p]] += total;  // viz: up
    }
    return score;
}

int main() {
    string s;
    cin >> s;
    for (long long x : echoScores(s)) cout << x << ' ';
    cout << '\n';
    return 0;
}
