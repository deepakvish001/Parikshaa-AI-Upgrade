#include <bits/stdc++.h>
using namespace std;

vector<long long> lessonCosts(const vector<int>& h, const vector<int>& s, const vector<int>& t) {
    int n = h.size();
    vector<long long> xs(t.begin() + 1, t.end());
    sort(xs.begin(), xs.end());
    xs.erase(unique(xs.begin(), xs.end()), xs.end());
    int size = xs.size();
    const long long inf = 1LL << 62;
    struct Line { long long m, b; };
    vector<Line> tree(4 * size + 4, {0, inf});
    vector<pair<int, Line>> history;
    vector<pair<int, size_t>> stack;
    vector<long long> cost(n, 0);
    for (int i = 0; i < n; i++) {
        if (i) {
            long long x = t[i];
            int node = 1, lo = 0, hi = size - 1;
            long long best = inf;
            while (true) {
                best = min(best, tree[node].m * x + tree[node].b);
                if (lo == hi) break;
                int mid = (lo + hi) / 2;
                if (x <= xs[mid]) node = 2 * node, hi = mid;
                else node = 2 * node + 1, lo = mid + 1;
            }
            cost[i] = (int)best;
        }
        while (!stack.empty() && h[stack.back().first] <= h[i]) {
            size_t mark = stack.back().second;
            stack.pop_back();
            while (history.size() > mark) {
                tree[history.back().first] = history.back().second;
                history.pop_back();
            }
        }
        stack.push_back({i, history.size()});  // viz: push
        if (!size) continue;
        Line line = {s[i], cost[i]};
        int node = 1, lo = 0, hi = size - 1;
        while (true) {
            int mid = (lo + hi) / 2;
            Line& here = tree[node];
            if (line.m * xs[mid] + line.b < here.m * xs[mid] + here.b) {
                history.push_back({node, here});
                swap(line, here);
            }
            if (lo == hi) break;
            if (line.m * xs[lo] + line.b < here.m * xs[lo] + here.b) node = 2 * node, hi = mid;
            else if (line.m * xs[hi] + line.b < here.m * xs[hi] + here.b) node = 2 * node + 1, lo = mid + 1;
            else break;
        }
    }
    return cost;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> h(n), s(n), t(n);
    for (int& v : h) cin >> v;
    for (int& v : s) cin >> v;
    for (int& v : t) cin >> v;
    vector<long long> cost = lessonCosts(h, s, t);
    for (int i = 0; i < n; i++) cout << cost[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
