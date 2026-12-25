#include <bits/stdc++.h>
using namespace std;

struct Request {
    long long l, r, g;
};
struct Span {
    long long first = -1, last = -1, gap = 0;
};
Span joinSpan(const Span& a, const Span& b) {
    if (a.first < 0) return b;
    if (b.first < 0) return a;
    return {a.first, b.last, max({a.gap, b.gap, b.first - a.last})};
}

// p[d] is the post opened on day d+1. Return the day of every request, or -1.
vector<int> coverDays(const vector<int>& p, const vector<Request>& requests) {
    int m = p.size(), q = requests.size(), size = 1;
    while (size < m) size *= 2;
    vector<int> spots = p;
    sort(spots.begin(), spots.end());
    vector<int> leaf(m), from(q), to(q), lo(q, 1), hi(q, m + 1);
    for (int i = 0; i < m; i++) leaf[i] = size + (lower_bound(spots.begin(), spots.end(), p[i]) - spots.begin());
    for (int j = 0; j < q; j++) {
        from[j] = lower_bound(spots.begin(), spots.end(), requests[j].l) - spots.begin();
        to[j] = upper_bound(spots.begin(), spots.end(), requests[j].r) - spots.begin();
    }
    while (true) {
        vector<vector<int>> ask(m + 1);
        bool active = false;
        for (int j = 0; j < q; j++)
            if (lo[j] < hi[j]) {
                ask[(lo[j] + hi[j]) / 2].push_back(j);
                active = true;
            }
        if (!active) break;
        vector<Span> tree(2 * size);
        for (int day = 1; day <= m; day++) {
            int k = leaf[day - 1];
            tree[k] = {p[day - 1], p[day - 1], 0};
            for (k /= 2; k; k /= 2) tree[k] = joinSpan(tree[2 * k], tree[2 * k + 1]);
            for (int j : ask[day]) {
                Span left, right;
                for (int a = from[j] + size, b = to[j] + size; a < b; a /= 2, b /= 2) {
                    if (a & 1) left = joinSpan(left, tree[a++]);
                    if (b & 1) right = joinSpan(tree[--b], right);
                }
                Span all = joinSpan(left, right);
                const Request& w = requests[j];
                if (all.first >= 0 && all.first - w.l <= 2 * w.g && w.r - all.last <= 2 * w.g && all.gap <= 2 * w.g) hi[j] = day;  // viz: test
                else lo[j] = day + 1;
            }
        }
    }
    for (int& d : lo)
        if (d > m) d = -1;
    return lo;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, q;
    cin >> m >> q;
    vector<int> p(m);
    for (int& x : p) cin >> x;
    vector<Request> requests(q);
    for (auto& w : requests) cin >> w.l >> w.r >> w.g;
    for (int d : coverDays(p, requests)) cout << d << '\n';
    return 0;
}
