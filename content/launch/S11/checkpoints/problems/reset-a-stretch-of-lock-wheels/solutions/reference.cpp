#include <bits/stdc++.h>
using namespace std;

struct Node { int left, right, count; long long total; };
static vector<Node> tree;
static vector<int> values;

static long long smallest(int u, int w, int c) {
    int lo = 0, hi = values.size() - 1;
    long long got = 0;
    while (lo < hi) {
        int here = tree[tree[w].left].count - tree[tree[u].left].count;
        int mid = (lo + hi) / 2;
        if (c <= here) {
            u = tree[u].left, w = tree[w].left, hi = mid;
        } else {
            c -= here;
            got += tree[tree[w].left].total - tree[tree[u].left].total;
            u = tree[u].right, w = tree[w].right, lo = mid + 1;
        }
    }
    return got + 1LL * c * values[lo];
}
// queries[i] = {l, r}, 1-based. Return one answer per question.
vector<long long> fewestTurns(int k, const vector<int>& a, const vector<pair<int, int>>& queries) {
    int n = a.size();
    vector<int> gap(n, 0);
    for (int i = 1; i < n; i++) gap[i] = (a[i] - a[i - 1] + k) % k;
    values = gap;
    sort(values.begin(), values.end());
    values.erase(unique(values.begin(), values.end()), values.end());
    tree.assign(1, {0, 0, 0, 0});
    vector<int> roots(1, 0);
    vector<long long> whole(1, 0);
    for (int i = 0; i < n; i++) {
        int v = gap[i];
        int pos = lower_bound(values.begin(), values.end(), v) - values.begin();
        int old = roots.back(), lo = 0, hi = values.size() - 1;
        roots.push_back(tree.size());
        while (true) {
            Node fresh = tree[old];
            fresh.count++, fresh.total += v;
            int node = tree.size();
            tree.push_back(fresh);
            if (lo == hi) break;
            int mid = (lo + hi) / 2;
            if (pos <= mid) tree[node].left = node + 1, old = fresh.left, hi = mid;
            else tree[node].right = node + 1, old = fresh.right, lo = mid + 1;
        }
        whole.push_back(whole.back() + v);
    }
    vector<long long> answers;
    for (auto [l, r] : queries) {
        long long x = a[l - 1] % k, y = (k - a[r - 1]) % k;
        if (x > y) swap(x, y);
        int inner = r - l;
        long long everything = whole[r] - whole[l] + x + y;  // viz: sum
        long long want = inner + 2 - everything / k;
        long long extra[3] = {0, x, x + y}, best = LLONG_MAX;
        for (int taken = 0; taken <= 2; taken++) {
            long long rest = want - taken;
            if (rest < 0 || rest > inner) continue;
            long long value = extra[taken] + (rest ? smallest(roots[l], roots[r], rest) : 0);
            if (value < best)
                best = value;  // viz: pick
        }
        answers.push_back(best);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q, k;
    cin >> n >> q >> k;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    vector<pair<int, int>> queries(q);
    for (auto& [l, r] : queries) cin >> l >> r;
    for (long long answer : fewestTurns(k, a, queries)) cout << answer << '\n';
    return 0;
}
