#include <bits/stdc++.h>
using namespace std;

struct Arrows {
    vector<int> head, nxt, to;
    void add(int a, int b) {
        nxt.push_back(head[a]);
        head[a] = to.size();
        to.push_back(b);
    }
    void both(int a, int b) {
        add(a, b);
        add(b ^ 1, a ^ 1);
    }
    vector<int> components() {
        int size = head.size(), clock = 0, found = 0;
        vector<int> index(size, 0), low(size, 0), comp(size, -1), edge = head, st, path;
        for (int root = 0; root < size; root++) {
            if (index[root]) continue;
            path.push_back(root);
            while (!path.empty()) {
                int x = path.back();
                if (!index[x]) {
                    index[x] = low[x] = ++clock;
                    st.push_back(x);
                }
                if (edge[x] >= 0) {
                    int y = to[edge[x]];
                    edge[x] = nxt[edge[x]];
                    if (!index[y]) path.push_back(y);
                    else if (comp[y] < 0) low[x] = std::min(low[x], index[y]);
                    continue;
                }
                path.pop_back();
                if (!path.empty()) low[path.back()] = std::min(low[path.back()], low[x]);
                if (low[x] == index[x]) {
                    int y;
                    do {
                        y = st.back();
                        st.pop_back();
                        comp[y] = found;
                    } while (y != x);
                    found++;
                }
            }
        }
        return comp;
    }
};

// crews[i] = {s1, t1, s2, t2, loud}. Return n letters A or B, or "" if there is no way.
string bookSlots(int n, const vector<array<int, 5>>& crews) {
    int m = 2 * n;
    vector<int> start(m), stop(m), loud(m), order(m);
    for (int i = 0; i < n; i++)
        for (int k = 0; k < 2; k++) {
            start[2 * i + k] = crews[i][2 * k];
            stop[2 * i + k] = crews[i][2 * k + 1];
            loud[2 * i + k] = crews[i][4];
        }
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) { return start[a] < start[b]; });
    vector<int> begins(m);
    for (int i = 0; i < m; i++) begins[i] = start[order[i]];
    int leaves = 1;
    while (leaves < m) leaves *= 2;
    Arrows g;
    g.head.assign(m + 4 * leaves, -1);
    auto node = [&](int tree, int k) {
        if (k < leaves) return m + 2 * (tree * leaves + k);
        if (k - leaves >= m) return -1;
        int p = order[k - leaves];
        return tree == 0 || loud[p] ? p : -1;
    };
    for (int tree = 0; tree < 2; tree++)
        for (int k = 2; k < 2 * leaves; k++) {
            int child = node(tree, k);
            if (child >= 0) g.both(child, node(tree, k / 2));
        }
    for (int at = 0; at < m; at++) {
        int p = order[at];
        int tree = loud[p] ? 0 : 1;
        int lo = leaves + at + 1;
        int hi = leaves + (upper_bound(begins.begin(), begins.end(), stop[p]) - begins.begin());  // viz: block
        for (; lo < hi; lo /= 2, hi /= 2) {
            if (lo & 1) {
                int other = node(tree, lo++);
                if (other >= 0) g.both(p, other ^ 1);
            }
            if (hi & 1) {
                int other = node(tree, --hi);
                if (other >= 0) g.both(p, other ^ 1);
            }
        }
    }
    vector<int> comp = g.components();
    for (size_t x = 0; x < comp.size(); x += 2)
        if (comp[x] == comp[x + 1]) return "";
    string plan;
    for (int i = 0; i < n; i++) plan += comp[2 * i] < comp[2 * i + 1] ? 'A' : 'B';
    return plan;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<array<int, 5>> crews(n);
    for (auto& c : crews)
        for (int& x : c) cin >> x;
    string plan = bookSlots(n, crews);
    if (plan.empty()) cout << "NO\n";
    else cout << "YES\n" << plan << '\n';
    return 0;
}
