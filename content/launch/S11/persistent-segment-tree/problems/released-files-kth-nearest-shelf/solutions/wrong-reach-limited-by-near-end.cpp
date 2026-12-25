#include <bits/stdc++.h>
using namespace std;

struct Node {
    int l, r, num;
};
static Node T[800005];
static int used = 1;

static int put(int old, int lo, int hi, int pos) {
    int node = used++;
    T[node] = T[old];
    T[node].num++;
    if (lo < hi) {
        int mid = (lo + hi) / 2;
        if (pos <= mid) T[node].l = put(T[old].l, lo, mid, pos);
        else T[node].r = put(T[old].r, mid + 1, hi, pos);
    }
    return node;
}

static int upto(int node, int n, int end) {
    if (end >= n) return T[node].num;
    if (end <= 0) return 0;
    int lo = 1, hi = n, found = 0;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (end <= mid) {
            node = T[node].l, hi = mid;
        } else {
            found += T[T[node].l].num;
            node = T[node].r, lo = mid + 1;
        }
    }
    return found + T[node].num;
}
// y[0..n-1] are the years; visitor i is p[i], year[i], k[i]. Return the reaches.
vector<int> walkDistance(int n, const vector<int>& y, int q, const vector<int>& p, const vector<int>& year,
                         const vector<int>& k) {
    used = 1;
    vector<pair<int, int>> order;
    for (int i = 0; i < n; i++) order.push_back({y[i], i + 1});
    sort(order.begin(), order.end());
    vector<int> years, root{0}, answers;
    for (auto& [value, pos] : order) {
        years.push_back(value);
        root.push_back(put(root.back(), 1, n, pos));
    }
    for (int i = 0; i < q; i++) {
        int version = root[upper_bound(years.begin(), years.end(), year[i]) - years.begin()];
        if (T[version].num < k[i]) {
            answers.push_back(-1);
            continue;
        }
        int low = 0, high = min(p[i] - 1, n - p[i]);
        while (low < high) {
            int d = (low + high) / 2;
            if (upto(version, n, p[i] + d) - upto(version, n, p[i] - d - 1) >= k[i]) {  // viz: probe
                high = d;
            } else {
                low = d + 1;
            }
        }
        answers.push_back(low);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> y(n), p(q), year(q), k(q);
    for (int& e : y) cin >> e;
    for (int i = 0; i < q; i++) cin >> p[i] >> year[i] >> k[i];
    for (int x : walkDistance(n, y, q, p, year, k)) cout << x << '\n';
    return 0;
}
