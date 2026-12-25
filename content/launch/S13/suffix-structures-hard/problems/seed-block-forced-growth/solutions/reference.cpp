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

// seeds are {l, r}, counted from 1. Return {length, blocks} for each.
vector<pair<int, long long>> growSeeds(const string& s, const vector<pair<int, int>>& seeds) {
    Sam a(s);
    int m = a.len.size();
    vector<int> places(m, 0), last(m);
    for (int v : a.ends) places[v] = 1;
    for (int i = m - 1; i > 0; i--) places[a.link[a.order[i]]] += places[a.order[i]];
    vector<long long> blocks(m, 0);
    for (int i = m - 1; i > 0; i--) {
        int v = a.order[i];
        last[v] = v;
        for (int w : a.nxt[v])
            if (w && places[w] == places[v]) last[v] = last[w];
        blocks[last[v]] += a.len[v] - a.len[a.link[v]];
    }
    a.link[0] = 0;
    vector<vector<int>> lift = {a.link};
    for (int k = 1; k < 17; k++) {
        vector<int> up(m);
        for (int v = 0; v < m; v++) up[v] = lift[k - 1][lift[k - 1][v]];
        lift.push_back(up);
    }
    vector<pair<int, long long>> answer;
    for (auto [l, r] : seeds) {
        int v = a.ends[r - 1];
        for (int k = 16; k >= 0; k--)
            if (a.len[lift[k][v]] >= r - l + 1) v = lift[k][v];
        answer.push_back({a.len[last[v]], blocks[last[v]]});  // viz: seed
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    string s;
    cin >> n >> q >> s;
    vector<pair<int, int>> seeds(q);
    for (auto& [l, r] : seeds) cin >> l >> r;
    for (auto [size, blocks] : growSeeds(s, seeds)) cout << size << ' ' << blocks << '\n';
    return 0;
}
