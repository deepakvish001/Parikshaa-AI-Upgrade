#include <bits/stdc++.h>
using namespace std;

struct Sam {
    // State 0 is the empty pattern. The ends of state v get the places start[v] .. start[v] + weight[v] - 1
    // in one common order; place[i] is the place of the prefix that ends at bead i.
    vector<array<int, 26>> nxt;
    vector<int> len, link, weight, start, place;
    int add(int length, int up) {
        nxt.push_back({});
        len.push_back(length);
        link.push_back(up);
        return (int)len.size() - 1;
    }
    explicit Sam(const string& s) {
        int n = s.size(), last = add(0, -1);
        nxt.reserve(2 * n + 2);
        vector<int> ends;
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
        int m = len.size();
        vector<int> from(n + 2, 0), order(m);
        for (int l : len) from[l + 1]++;
        for (int i = 1; i <= n + 1; i++) from[i] += from[i - 1];
        for (int v = 0; v < m; v++) order[from[len[v]]++] = v;
        weight.assign(m, 0);
        start.assign(m, 0);
        for (int v : ends) weight[v] = 1;
        vector<int> unused = weight;
        for (int i = m - 1; i > 0; i--) weight[link[order[i]]] += weight[order[i]];
        for (int i = 1; i < m; i++) {
            int v = order[i], up = link[v];
            start[v] = unused[up];
            unused[up] += weight[v];
            unused[v] += start[v];
        }
        for (int v : ends) place.push_back(start[v]);
    }
};

// Return the number of different fair patterns.
long long fairPatterns(const string& s) {
    int n = s.size(), top2 = 1;
    Sam a(s);
    int m = a.len.size();
    vector<int> line(n), heavy(m, 0), tree(n + 1, 0);
    for (int i = 0; i < n; i++) line[a.place[i]] = i;
    for (int v = 1; v < m; v++) {
        int up = a.link[v];
        if (!heavy[up] || a.weight[v] > a.weight[heavy[up]]) heavy[up] = v;
    }
    while (top2 * 2 <= n) top2 *= 2;
    auto change = [&](int from, int to, int by) {
        for (int k = from; k < to; k++)
            for (int i = line[k] + 1; i <= n; i += i & -i) tree[i] += by;
    };
    auto kth = [&](int k) {
        int at = 0;
        for (int step = top2; step; step /= 2)
            if (at + step <= n && tree[at + step] < k) at += step, k -= tree[at];
        return at;
    };
    // How many pairs, without the outer one, are at least `need` apart?
    auto innerPairs = [&](int many, int need) {
        int lo = 1, hi = (many + 1) / 2;
        while (lo < hi) {
            int mid = (lo + hi + 1) / 2;
            if (kth(many - mid + 1) - kth(mid) >= need) lo = mid;
            else hi = mid - 1;
        }
        return lo - 1;
    };
    long long answer = 0;
    for (int top = 1; top < m; top++) {
        if (a.weight[top] == 1 || (a.link[top] && heavy[a.link[top]] == top)) continue;
        vector<int> path;
        for (int v = top; v; v = heavy[v]) path.push_back(v);
        for (int i = (int)path.size() - 1; i >= 0; i--) {
            int v = path[i], down = heavy[v], from = a.start[v], to = from + a.weight[v];
            if (down) {
                change(from, a.start[down], 1);
                from = a.start[down] + a.weight[down];
            }
            change(from, to, 1);
            int many = a.weight[v];
            if (many == 1) continue;
            int low = a.len[a.link[v]], high = a.len[v], outer = kth(many) - kth(1);
            int spoiled = innerPairs(many, low) - innerPairs(many, high);
            bool good = high <= outer && innerPairs(many, high - 1) == innerPairs(many, high);
            answer += good ? high - low : 0 * spoiled;
        }
        change(a.start[top], a.start[top] + a.weight[top], -1);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    cout << fairPatterns(s) << '\n';
    return 0;
}
