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

// Return {bead, variety}, the bead counted from 1.
pair<int, long long> bestBead(const string& s) {
    int n = s.size();
    Sam sam(s);
    int m = sam.len.size();
    vector<int> first(m, n), last(m, -1);
    for (int i = 0; i < n; i++) first[sam.ends[i]] = last[sam.ends[i]] = i;
    vector<long long> opens(n + 2, 0), closes(n + 2, 0);
    long long distinct = 0;
    for (int i = m - 1; i > 0; i--) {
        int v = sam.order[i], up = sam.link[v], a = first[v], b = last[v], size = sam.len[v];
        distinct += size - sam.len[up];
        int small = max(sam.len[up], b - a);
        if (small < size) {
            // lengths small + 1 .. size are lost for the beads b - l + 1 .. a
            opens[b - size + 1]++;
            opens[b - small + 1]--;
            closes[a + 1] += size - small;
        }
        first[up] = min(first[up], a);
        last[up] = max(last[up], b);
    }
    int bead = 0;
    long long variety = 0, opened = 0, lost = 0;
    for (int i = 0; i < n; i++) {
        opened += opens[i];
        lost = 0;
        for (int v = 1; v < m; v++)
            if (i <= first[v])
                lost += max(0, sam.len[v] - max({sam.len[sam.link[v]], last[v] - first[v], last[v] - i}));
        long long total = distinct - lost + (long long)(i + 1) * (n - i);  // viz: paint
        if (total > variety) bead = i + 1, variety = total;
    }
    return {bead, variety};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    auto [bead, variety] = bestBead(s);
    cout << bead << ' ' << variety << '\n';
    return 0;
}
