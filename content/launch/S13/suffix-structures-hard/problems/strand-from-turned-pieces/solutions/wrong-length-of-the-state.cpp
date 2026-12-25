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

// run[i]: the longest stretch of t from i that, read backwards, occurs in s.
vector<int> runs(const string& s, const string& t) {
    Sam a(s);
    vector<int> run(t.size());
    int v = 0, size = 0;
    for (int i = (int)t.size() - 1; i >= 0; i--) {
        int c = t[i] - 'a';
        while (v && !a.nxt[v][c]) {
            v = a.link[v];
            size = a.len[v];
        }
        if (a.nxt[v][c]) {
            v = a.nxt[v][c];
            size = a.len[v];
        }
        run[i] = size;
    }
    return run;
}

// Return the number of parts of t with cost exactly k.
long long exactPieces(const string& s, const string& t, int k) {
    int m = t.size();
    vector<int> turned = runs(s, t), straight = runs(string(s.rbegin(), s.rend()), t);
    vector<int> far(m + 1), at(m + 1);
    iota(far.begin(), far.end(), 0);
    iota(at.begin(), at.end(), 0);
    for (int i = 0; i < m; i++) {
        far[i] = min(m, i + max(turned[i], straight[i]));
    }
    vector<int> step = far;
    for (int left = k - 1; left; left >>= 1) {
        if (left & 1)
            for (int& x : at) x = step[x];
        vector<int> twice(m + 1);
        for (int i = 0; i <= m; i++) twice[i] = step[step[i]];
        step = twice;
    }
    long long total = 0;
    for (int i = 0; i < m; i++) total += far[at[i]] - at[i];
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    string s, t;
    cin >> n >> m >> k >> s >> t;
    cout << exactPieces(s, t, k) << '\n';
    return 0;
}
