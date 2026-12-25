#include <bits/stdc++.h>
using namespace std;

// parent[i] and reach[i] are for house i, 1..n. questions[i] = {u, v, c}.
vector<int> biggestOrder(int n, const vector<int>& parent, const vector<int>& reach, const vector<array<int, 3>>& questions) {
    vector<int> values(reach.begin() + 1, reach.end());
    sort(values.begin(), values.end());
    values.erase(unique(values.begin(), values.end()), values.end());
    int top = (int)values.size() - 1;
    vector<int> size(n + 1, 1), heavy(n + 1, 0), head(n + 1, 1), depth(n + 1, 0), roots(n + 1, 0);
    for (int v = n; v > 1; v--) {
        int p = parent[v];
        size[p] += size[v];
        if (!heavy[p] || size[v] > size[heavy[p]]) heavy[p] = v;
    }
    struct Node { int left, right, count; };
    vector<Node> t(1, {0, 0, 0});
    t.reserve(n * 18 + 2);
    for (int v = 1; v <= n; v++) {
        int p = parent[v];
        if (v > 1) {
            head[v] = heavy[p] == v ? head[p] : v;
            depth[v] = depth[p] + 1;
        }
        int at = (int)(lower_bound(values.begin(), values.end(), reach[v]) - values.begin());
        int old = roots[p], lo = 0, hi = top;
        roots[v] = (int)t.size();
        while (true) {
            Node now = t[old];
            now.count++;
            if (lo == hi) {
                t.push_back(now);
                break;
            }
            int mid = (lo + hi) / 2, child = (int)t.size() + 1;
            if (at <= mid) {
                old = now.left;
                now.left = child;
                hi = mid;
            } else {
                old = now.right;
                now.right = child;
                lo = mid + 1;
            }
            t.push_back(now);
        }
    }
    vector<int> out;
    for (auto [u, v, c] : questions) {
        int x = u, y = v;
        while (head[x] != head[y]) {
            if (depth[head[x]] < depth[head[y]]) swap(x, y);
            x = parent[head[x]];
        }
        int meet = depth[x] < depth[y] ? x : y;
        int a = roots[u], b = roots[v], d = roots[meet], e = roots[parent[meet]];
        int lo = 0, hi = top, above = 0, best = 0;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            int here = above + t[t[a].right].count + t[t[b].right].count - t[t[d].right].count - t[t[e].right].count;
            int fit = (int)(((long long)values[mid + 1] + c - 1) / c);
            if (here <= fit) {
                best = std::max(best, here);
                above = here;
                a = t[a].left, b = t[b].left, d = t[d].left, e = t[e].left, hi = mid;  // viz: low
            } else {
                best = std::max(best, fit);
                a = t[a].right, b = t[b].right, d = t[d].right, e = t[e].right, lo = mid + 1;  // viz: high
            }
        }
        int here = above + t[a].count + t[b].count - t[d].count - t[e].count;
        out.push_back(std::max(best, std::min(here, values[lo] / c)));  // viz: done
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> reach(n + 1, 0), parent(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> reach[i];
    for (int i = 2; i <= n; i++) cin >> parent[i];
    vector<array<int, 3>> questions(q);
    for (auto& a : questions) cin >> a[0] >> a[1] >> a[2];
    for (int h : biggestOrder(n, parent, reach, questions)) cout << h << '\n';
    return 0;
}
