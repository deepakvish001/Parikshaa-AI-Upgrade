#include <bits/stdc++.h>
using namespace std;

int mostBroken(int total, int gap, const vector<int>& a, const vector<int>& b) {
    int size = 1;
    while (size < total) size *= 2;
    vector<vector<int>> starts(total + 1), ends(total + 1);
    vector<int> diff(total + 1), cover(total), tree(2 * size), lazy(2 * size);
    for (size_t i = 0; i < a.size(); i++) {
        int left = a[i] + 1, right = total - b[i] - 1;
        if (left > right) continue;
        starts[left].push_back(left);
        ends[right + 1].push_back(left);
        diff[left]++;
        diff[right + 1]--;
    }
    for (int x = 1; x < total; x++) cover[x] = cover[x - 1] + diff[x], tree[size + x] = cover[x];
    for (int v = size - 1; v > 0; v--) tree[v] = max(tree[2 * v], tree[2 * v + 1]);
    auto addFrom = [&](int left, int d) {
        int v = size + left;
        tree[v] += d;
        while (v > 1) {
            if (!(v & 1)) tree[v + 1] += d, lazy[v + 1] += d;
            v /= 2;
            tree[v] = max(tree[2 * v], tree[2 * v + 1]) + lazy[v];
        }
    };
    int best = 0;
    for (int x = 1; x < total; x++) {
        for (int left : starts[x]) addFrom(left, -1);
        for (int left : ends[x]) addFrom(left, 1);
        if (x > gap) {
            int v = size + x - gap, other = tree[v];
            while (v > 1) {
                if (v & 1) other = max(other, tree[v - 1]);
                v /= 2;
                other += lazy[v];
            }
            best = max(best, cover[x] + other);
        }
        int here = best;  // viz: point
        (void)here;
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, total, gap;
    cin >> n >> total >> gap;
    vector<int> a(n), b(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> b[i];
    cout << mostBroken(total, gap, a, b) << '\n';
    return 0;
}
