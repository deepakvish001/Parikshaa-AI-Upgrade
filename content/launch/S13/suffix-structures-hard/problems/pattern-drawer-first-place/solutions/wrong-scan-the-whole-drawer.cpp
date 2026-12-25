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

// Return the first place of each requested card, or -1.
vector<int> findCards(const string& s, const vector<int>& lengths, const vector<int>& ks) {
    int n = s.size();
    Sam a(string(s.rbegin(), s.rend()));
    int m = a.len.size();
    vector<int> first(m, n);
    for (int j = 0; j < n; j++) first[a.ends[j]] = n - 1 - j;
    for (int i = m - 1; i > 0; i--) {
        int v = a.order[i], up = a.link[v];
        first[up] = min(first[up], first[v]);
    }
    vector<vector<int>> byLetter(26);
    for (int v = 1; v < m; v++) byLetter[s[first[v] + a.len[a.link[v]]] - 'a'].push_back(v);
    vector<int> head(m, -1), sib(m, -1);  // children, the largest letter first
    for (auto& group : byLetter)
        for (int v : group) sib[v] = head[a.link[v]], head[a.link[v]] = v;
    vector<int> place(m), pre, stack = {0};
    while (!stack.empty()) {
        int v = stack.back();
        stack.pop_back();
        place[v] = pre.size();
        pre.push_back(v);
        for (int c = head[v]; c != -1; c = sib[c]) stack.push_back(c);
    }
    vector<vector<int>> asked(n + 1);
    for (int i = 0; i < (int)ks.size(); i++) asked[lengths[i]].push_back(i);
    vector<int> tree(m + 1, 0);
    auto add = [&](int at, int delta) {
        for (; at <= m; at += at & -at) tree[at] += delta;
    };
    int top = 1;
    while (top * 2 <= m) top *= 2;
    vector<int> answer(ks.size(), -1);
    int cards = 0, done = 0;
    for (int size = 1; size <= n; size++) {
        while (done < m && a.len[a.order[done]] == size - 1) {
            int v = a.order[done++];
            if (v) add(place[v] + 1, -1), cards--;
            for (int c = head[v]; c != -1; c = sib[c]) add(place[c] + 1, 1), cards++;
        }
        for (int i : asked[size]) {
            int k = ks[i], at = 0;
            if (k > cards) continue;
            for (;; at++) {
                int v = pre[at];
                if (v && a.len[a.link[v]] < size && a.len[v] >= size && --k == 0) break;
            }
            answer[i] = first[pre[at]] + 1;  // viz: card
        }
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    string s;
    cin >> n >> q >> s;
    vector<int> lengths(q), ks(q);
    for (int i = 0; i < q; i++) cin >> lengths[i] >> ks[i];
    for (int x : findCards(s, lengths, ks)) cout << x << '\n';
    return 0;
}
