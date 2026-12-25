#include <bits/stdc++.h>
using namespace std;

struct Node {
    int l, r, num;
    long long mark;
};
static Node T[750005];
static int used = 1;

static int put(int old, int lo, int hi, int pos, long long w) {
    int node = used++;
    T[node] = T[old];
    T[node].num++;
    T[node].mark += w;
    if (lo < hi) {
        int mid = (lo + hi) / 2;
        if (pos <= mid) T[node].l = put(T[old].l, lo, mid, pos, w);
        else T[node].r = put(T[old].r, mid + 1, hi, pos, w);
    }
    return node;
}
// a[0..n-1] are the codes; comparison i is l1[i], r1[i], l2[i], r2[i]. Return {code, first, second} for each.
vector<array<int, 3>> firstDifference(int n, const vector<int>& a, int q, const vector<int>& l1, const vector<int>& r1,
                                      const vector<int>& l2, const vector<int>& r2) {
    used = 1;
    vector<int> codes = a;
    sort(codes.begin(), codes.end());
    codes.erase(unique(codes.begin(), codes.end()), codes.end());
    int top = codes.size() - 1;
    mt19937_64 rng(20261225);
    vector<long long> weight(codes.size());
    for (size_t c = 0; c < codes.size(); c++) weight[c] = codes[c];
    vector<int> root(n + 1, 0);
    for (int i = 0; i < n; i++) {
        int pos = lower_bound(codes.begin(), codes.end(), a[i]) - codes.begin();
        root[i + 1] = put(root[i], 0, top, pos, weight[pos]);
    }
    vector<array<int, 3>> answers;
    for (int i = 0; i < q; i++) {
        int p = root[r1[i]], o = root[l1[i] - 1], s = root[r2[i]], t = root[l2[i] - 1];
        if (T[p].num - T[o].num == T[s].num - T[t].num && T[p].mark - T[o].mark == T[s].mark - T[t].mark) {
            answers.push_back({-1, 0, 0});  // viz: alike
            continue;
        }
        int lo = 0, hi = top;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            int x = T[p].l, y = T[o].l, z = T[s].l, w = T[t].l;
            if (T[x].num - T[y].num != T[z].num - T[w].num || T[x].mark - T[y].mark != T[z].mark - T[w].mark) {
                p = x, o = y, s = z, t = w, hi = mid;
            } else {
                p = T[p].r, o = T[o].r, s = T[s].r, t = T[t].r, lo = mid + 1;
            }
        }
        answers.push_back({codes[lo], T[p].num - T[o].num, T[s].num - T[t].num});  // viz: verdict
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n), l1(q), r1(q), l2(q), r2(q);
    for (int& e : a) cin >> e;
    for (int i = 0; i < q; i++) cin >> l1[i] >> r1[i] >> l2[i] >> r2[i];
    for (auto& [code, first, second] : firstDifference(n, a, q, l1, r1, l2, r2)) {
        if (code < 0) cout << -1 << '\n';
        else cout << code << ' ' << first << ' ' << second << '\n';
    }
    return 0;
}
