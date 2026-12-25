#include <bits/stdc++.h>
using namespace std;

struct Node {
    int left, right, sum;
};
static Node pool_[8000000];
static int used_ = 1;

int addAt(int node, int lo, int hi, int pos, int delta) {
    int copy = used_++;
    pool_[copy] = pool_[node];
    pool_[copy].sum += delta;
    if (lo < hi) {
        int mid = (lo + hi) / 2;
        if (pos <= mid) pool_[copy].left = addAt(pool_[node].left, lo, mid, pos, delta);
        else pool_[copy].right = addAt(pool_[node].right, mid + 1, hi, pos, delta);
    }
    return copy;
}

// a[i] is the case number of box i + 1; question j is (x[j], y[j]). Return the answers.
vector<int> countRuns(const vector<int>& a, const vector<int>& x, const vector<int>& y) {
    int n = a.size(), top = 0;
    vector<int> last(n + 2, 0), version(n + 1, 0);
    for (int r = 1; r <= n; r++) {
        int v = a[r - 1];
        for (int w : {v, v - 1})
            if (w >= 1 && last[w] > last[w + 1]) {
                top = addAt(top, 1, n, last[w], -1);
                if (last[w + 1]) top = addAt(top, 1, n, last[w + 1], 1);
            }
        last[v] = r;
        top = addAt(top, 1, n, r, 1);
        if (last[v + 1]) top = addAt(top, 1, n, last[v + 1], -1);
        version[r] = top;
    }
    vector<int> answers;
    int previous = 0;
    for (size_t j = 0; j < x.size(); j++) {
        int l = (x[j] + previous) % n + 1, r = (y[j] + previous) % n + 1;
        if (l > r) swap(l, r);
        int node = version[n], lo = 1, hi = n, total = 0;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (l <= mid) {
                total += pool_[pool_[node].right].sum;
                node = pool_[node].left;
                hi = mid;
            } else {
                node = pool_[node].right;
                lo = mid + 1;
            }
        }
        previous = total + pool_[node].sum;  // viz: ask
        answers.push_back(previous);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n), x(q), y(q);
    for (int& value : a) cin >> value;
    for (int j = 0; j < q; j++) cin >> x[j] >> y[j];
    for (int answer : countRuns(a, x, y)) cout << answer << ' ';
    cout << '\n';
    return 0;
}
