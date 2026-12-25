#include <bits/stdc++.h>
using namespace std;

struct Node {
    int left, right, number;
    long long total;
};

// Line i has kind[i], the old plan plan[i] and value[i] (x or w, else 0). Return the answers in order.
vector<int> answerCage(const vector<int>& kind, const vector<int>& plan, const vector<long long>& value) {
    int q = (int)kind.size();
    vector<long long> values;
    for (int i = 0; i < q; i++)
        if (kind[i] <= 2) values.push_back(value[i]);
    if (values.empty()) values.push_back(1);
    sort(values.begin(), values.end());
    values.erase(unique(values.begin(), values.end()), values.end());
    int last = (int)values.size() - 1;
    vector<int> parent{0}, jump{0}, depth{0}, root{0};  // the tree of wagons; node 0 is no wagon
    vector<Node> tree{{0, 0, 0, 0}};                    // the count trees; tree node 0 is empty
    tree.reserve(q * 18 + 1);
    vector<int> front{0}, back{0}, top{0};  // each plan: its two end nodes and the top node of the path
    vector<int> answers;

    // the node just below `above` on the way to `node`
    auto stepDown = [&](int node, int above) {
        int want = depth[above] + 1;
        while (depth[node] > want) node = depth[jump[node]] >= want ? jump[node] : parent[node];
        return node;
    };

    for (int i = 0; i < q; i++) {
        int k = kind[i], p = plan[i];
        long long x = value[i];
        int f = front[p], b = back[p], t = top[p];
        if (k == 6) {
            int c = root[f], d = root[b], e = root[t], g = root[parent[t]];
            int lo = 0, hi = last;
            long long taken = 0;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                const Node &c1 = tree[tree[c].left], &d1 = tree[tree[d].left];
                const Node &e1 = tree[tree[e].left], &g1 = tree[tree[g].left];
                long long weight = c1.total + d1.total - e1.total - g1.total;
                if (weight <= x) {
                    x -= weight;
                    taken += c1.number + d1.number - e1.number - g1.number;
                    c = tree[c].right, d = tree[d].right, e = tree[e].right, g = tree[g].right;
                    lo = mid + 1;
                } else {
                    c = tree[c].left, d = tree[d].left, e = tree[e].left, g = tree[g].left;
                    hi = mid;
                }
            }
            long long same = tree[c].number + tree[d].number - tree[e].number - tree[g].number;
            taken += min(same, x / values[lo]);
            answers.push_back((int)taken);  // viz: ask
            continue;
        }
        if (k <= 2) {
            int u = k == 1 ? f : b;
            int node = (int)parent.size();
            parent.push_back(u);
            depth.push_back(depth[u] + 1);
            int j = jump[u];
            jump.push_back(depth[u] - depth[j] == depth[j] - depth[jump[j]] ? jump[j] : u);
            int old = root[u], fresh = (int)tree.size();
            root.push_back(fresh);
            int lo = 0, hi = last;
            int spot = (int)(lower_bound(values.begin(), values.end(), x) - values.begin());
            while (lo < hi) {
                Node from = tree[old];
                from.number++;
                from.total += x;
                fresh++;
                int mid = (lo + hi) / 2;
                if (spot <= mid) {
                    old = from.left;
                    from.left = fresh;
                    hi = mid;
                } else {
                    old = from.right;
                    from.right = fresh;
                    lo = mid + 1;
                }
                tree.push_back(from);
            }
            Node leaf = tree[old];
            leaf.number++;
            leaf.total += x;
            tree.push_back(leaf);
            if (f == 0) f = b = t = node;
            else if (k == 1) f = node;
            else b = node;
        } else if (k == 5) {
            swap(f, b);
        } else if (f == b) {
            f = b = t = 0;
        } else if (k == 3) {
            if (f == t) {
                f = stepDown(b, f);
                t = f;
            } else {
                f = parent[f];
            }
        } else {
            if (b == t) {
                b = stepDown(f, b);
                t = b;
            } else {
                b = parent[b];
            }
        }
        front.push_back(f);
        back.push_back(b);
        top.push_back(t);  // viz: plan
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<int> kind(q), plan(q);
    vector<long long> value(q, 0);
    for (int i = 0; i < q; i++) {
        cin >> kind[i] >> plan[i];
        if (kind[i] <= 2 || kind[i] == 6) cin >> value[i];
    }
    for (int a : answerCage(kind, plan, value)) cout << a << '\n';
    return 0;
}
