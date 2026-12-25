#include <bits/stdc++.h>
using namespace std;

struct Sam {
    // State 0 is the empty pattern. ends[i]: state of the prefix ending at i. order: states by length.
    vector<array<int, 26>> nxt;
    vector<int> len, link, ends, order;
    int add(int length, int up) {
        nxt.push_back({});
        len.push_back(length);
        link.push_back(up);
        return (int)len.size() - 1;
    }
    explicit Sam(const string& s) {
        int n = s.size(), last = add(0, -1);
        nxt.reserve(2 * n + 2);
        for (char ch : s) {
            int c = ch - 'a', cur = add(len[last] + 1, 0), p = last;
            while (p >= 0 && !nxt[p][c]) nxt[p][c] = cur, p = link[p];
            if (p >= 0) {
                int q = nxt[p][c];
                if (len[q] == len[p] + 1) {
                    link[cur] = q;
                } else {
                    int clone = add(len[p] + 1, link[q]);
                    nxt[clone] = nxt[q];
                    while (p >= 0 && nxt[p][c] == q) nxt[p][c] = clone, p = link[p];
                    link[q] = link[cur] = clone;
                }
            }
            ends.push_back(cur);
            last = cur;
        }
        vector<int> start(n + 2, 0);
        for (int l : len) start[l + 1]++;
        for (int i = 1; i <= n + 1; i++) start[i] += start[i - 1];
        order.resize(len.size());
        for (int v = 0; v < (int)len.size(); v++) order[start[len[v]]++] = v;
    }
};

// Return the number of patterns with a calm and a stressed occurrence.
long long twoFaced(const string& s, const vector<int>& w, long long limit) {
    int n = s.size();
    vector<int> calm(n);
    long long total = 0;
    int start = 0;
    for (int end = 0; end < n; end++) {
        total += w[end];
        while (total > limit) total -= w[start++];
        calm[end] = end - start + 1;  // viz: calm
    }
    Sam a(s);
    int m = a.len.size();
    vector<int> low(m, n + 1), high(m, -1);
    for (int end = 0; end < n; end++) low[a.ends[end]] = high[a.ends[end]] = end;
    long long answer = 0;
    for (int i = m - 1; i > 0; i--) {
        int v = a.order[i], up = a.link[v];
        int x = calm[low[v]], y = calm[high[v]];
        answer += max(0, min(a.len[v], max(x, y)) - max(a.len[up], min(x, y)));
        low[up] = min(low[up], low[v]);
        high[up] = max(high[up], high[v]);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long limit;
    string s;
    cin >> n >> limit >> s;
    vector<int> w(n);
    for (int& x : w) cin >> x;
    cout << twoFaced(s, w, limit) << '\n';
    return 0;
}
