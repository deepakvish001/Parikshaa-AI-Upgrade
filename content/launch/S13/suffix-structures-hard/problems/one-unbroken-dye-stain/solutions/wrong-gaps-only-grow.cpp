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

// Return the number of different tidy patterns.
long long oneStain(const string& s) {
    int n = s.size();
    Sam a(s);
    int m = a.len.size();
    vector<int> weight(m, 0), start(m, 0), heavy(m, 0), line(n), before(n), after(n);
    for (int v : a.ends) weight[v] = 1;
    vector<int> unused = weight;
    for (int i = m - 1; i > 0; i--) weight[a.link[a.order[i]]] += weight[a.order[i]];
    for (int i = 1; i < m; i++) {
        int v = a.order[i], up = a.link[v];
        start[v] = unused[up];
        unused[up] += weight[v];
        unused[v] += start[v];
        if (!heavy[up] || weight[v] > weight[heavy[up]]) heavy[up] = v;
    }
    for (int i = 0; i < n; i++) line[start[a.ends[i]]] = i;
    int width = 1;
    while (width < n) width *= 2;
    vector<int> tree(2 * width, 0);  // tree[width + p]: the gap from end p to the next end
    auto setGap = [&](int p, int gap) {
        int i = p + width;
        tree[i] = gap;
        for (i /= 2; i; i /= 2) {
            int best = max(tree[2 * i], tree[2 * i + 1]);
            if (tree[i] == best) break;
            tree[i] = best;
        }
    };
    long long answer = 0;
    for (int i = 1; i < m; i++) {
        int top = a.order[i];
        if (a.link[top] && heavy[a.link[top]] == top) continue;
        vector<int> places(line.begin() + start[top], line.begin() + start[top] + weight[top]);
        sort(places.begin(), places.end());
        int many = places.size();
        for (int k = 0; k < many; k++) {
            before[places[k]] = k ? places[k - 1] : -1;
            after[places[k]] = k + 1 < many ? places[k + 1] : -1;
            if (k + 1 < many) setGap(places[k], places[k + 1] - places[k]);
        }
        int gap = 0;
        for (int v = top; v;) {
            gap = max(gap, tree[1]);
            int shortest = max(a.len[a.link[v]] + 1, gap);
            answer += max(0, a.len[v] - shortest + 1);  // viz: state
            int down = heavy[v];
            for (int k = start[v]; k < start[v] + weight[v]; k++) {
                if (down && k == start[down]) k += weight[down];
                if (k >= start[v] + weight[v]) break;
                int p = line[k], l = before[p], r = after[p];
                if (l >= 0) after[l] = r, setGap(l, r >= 0 ? r - l : 0);
                if (r >= 0) before[r] = l, setGap(p, 0);
            }
            v = down;
        }
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    cout << oneStain(s) << '\n';
    return 0;
}
