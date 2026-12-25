#include <bits/stdc++.h>
using namespace std;

struct Line {
    long long a, b;
    long long at(long long x) const { return a * x + b; }
};
struct Node {
    vector<Line> hull;
    int p = 0;
};
static Node make_node(vector<Line> lines) {
    sort(lines.begin(), lines.end(), [](const Line& x, const Line& y) { return x.a != y.a ? x.a > y.a : x.b < y.b; });
    Node node;
    auto& h = node.hull;
    for (const Line& l : lines) {
        if (!h.empty() && h.back().a == l.a) continue;
        while (h.size() > 1) {
            Line u = h[h.size() - 2], v = h.back();
            if ((l.b - u.b) * (u.a - v.a) <= (v.b - u.b) * (u.a - l.a)) h.pop_back();
            else break;
        }
        h.push_back(l);
    }
    return node;
}
long long minDyeCost(int n, int K, int F, const vector<int>& m, const vector<int>& r) {
    vector<vector<Node>> tree(17);
    vector<Line> lines;
    vector<long long> dp(n + 1, 0);
    long long total = 0;
    for (int i = 1; i <= n; i++) {
        int j = i - 1;
        lines.push_back({r[j], dp[j] - (long long)r[j] * total});
        for (int k = 0; k < 17 && i % (1 << k) == 0; k++)
            tree[k].push_back(make_node(vector<Line>(lines.end() - (1 << k), lines.end())));
        total += m[j];
        int lo = max(0, i - K);
        long long best = 1000000000000000000LL;
        while (lo < i) {
            int k = 0;
            while (k + 1 < 17 && lo % (2 << k) == 0 && lo + (2 << k) <= i) k++;
            Node& node = tree[k][lo >> k];
            while (node.p + 1 < (int)node.hull.size() && node.hull[node.p + 1].at(total) <= node.hull[node.p].at(total))
                node.p++;
            best = min(best, node.hull[node.p].at(total));
            lo += 1 << k;
        }
        dp[i] = best + F;  // viz: lot
    }
    return dp[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, K, F;
    cin >> n >> K >> F;
    vector<int> m(n), r(n);
    for (int i = 0; i < n; i++) cin >> m[i] >> r[i];
    cout << minDyeCost(n, K, F, m, r) << '\n';
    return 0;
}
