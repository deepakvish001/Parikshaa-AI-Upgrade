#include <bits/stdc++.h>
using namespace std;

struct Query {
    int l, r, k;
};

struct Node {
    int left, right, head, tail, inner;
};

static vector<Node> tree_nodes;
static int width = 1, run_now = 0, total_now = 0;

static int join(int a, int b, int sizeA, int sizeB) {
    Node x = tree_nodes[a], y = tree_nodes[b];
    Node z{a, b, x.head == sizeA ? sizeA + y.head : x.head, y.tail == sizeB ? sizeB + x.tail : y.tail, x.inner + y.inner};
    if (x.head < sizeA && y.head < sizeB) z.inner += (x.tail + y.head) / width;
    tree_nodes.push_back(z);
    return tree_nodes.size() - 1;
}

static int build(int low, int high) {
    int a = 0, b = 0;
    if (low < high) {
        int mid = (low + high) / 2;
        a = build(low, mid);
        b = build(mid + 1, high);
    }
    tree_nodes.push_back({a, b, 0, 0, 0});
    return tree_nodes.size() - 1;
}

static int put(int old, int low, int high, int at) {
    if (low == high) {
        tree_nodes.push_back({0, 0, 1, 1, 0});
        return tree_nodes.size() - 1;
    }
    int mid = (low + high) / 2, a = tree_nodes[old].left, b = tree_nodes[old].right;
    if (at <= mid) a = put(a, low, mid, at);
    else b = put(b, mid + 1, high, at);
    return join(a, b, mid - low + 1, high - mid);
}

static void walk(int x, int low, int high, int l, int r) {
    if (r < low || high < l) return;
    if (l <= low && high <= r) {
        int size = high - low + 1;
        const Node& node = tree_nodes[x];
        if (node.head == size) run_now += size;
        else {
            total_now += (run_now + node.head) / width + node.inner;
            run_now = node.tail;
        }
        return;
    }
    int mid = (low + high) / 2;
    walk(tree_nodes[x].left, low, mid, l, r);
    walk(tree_nodes[x].right, mid + 1, high, l, r);
}

vector<int> highestMarks(const vector<int>& height, int w, const vector<Query>& queries) {
    int n = height.size();
    width = w;
    tree_nodes.assign(1, {0, 0, 0, 0, 0});
    int root = build(0, n - 1);
    vector<int> order(n), levels, roots;
    for (int i = 0; i < n; i++) order[i] = i;
    sort(order.begin(), order.end(), [&](int a, int b) { return height[a] > height[b]; });
    for (int count = 0; count < n; count++) {
        int i = order[count];
        root = put(root, 0, n - 1, i);  // viz: add
        if (count + 1 == n || height[order[count + 1]] != height[i]) {
            levels.push_back(height[i]);
            roots.push_back(root);
        }
    }
    vector<int> answers;
    for (const Query& x : queries) {
        if ((long long)x.k * w > x.r - x.l + 1) {
            answers.push_back(-1);
            continue;
        }
        int first = 0, last = roots.size() - 1;
        while (first < last) {
            int mid = (first + last) / 2;
            run_now = total_now = 0;
            walk(roots[mid], 0, n - 1, x.l - 1, x.r - 1);
            if (total_now >= x.k) last = mid;
            else first = mid + 1;
        }
        run_now = total_now = 0;
        walk(roots[first], 0, n - 1, x.l - 1, x.r - 1);
        answers.push_back(levels[first]);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, w, q;
    cin >> n >> w >> q;
    vector<int> height(n);
    for (int& x : height) cin >> x;
    vector<Query> queries(q);
    for (Query& x : queries) cin >> x.l >> x.r >> x.k;
    for (int x : highestMarks(height, w, queries)) cout << x << '\n';
    return 0;
}
