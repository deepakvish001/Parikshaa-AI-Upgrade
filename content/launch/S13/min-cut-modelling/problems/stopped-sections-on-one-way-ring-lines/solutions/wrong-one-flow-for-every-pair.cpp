#include <bits/stdc++.h>
using namespace std;

struct Flow {
    vector<int> first, nxt, to;
    vector<long long> cap;
    Flow(int n) : first(n, -1) {}
    void half(int u, int v, long long c) {
        to.push_back(v);
        cap.push_back(c);
        nxt.push_back(first[u]);
        first[u] = (int)to.size() - 1;
    }
    void add(int u, int v, long long c, long long back) {
        half(u, v, c);
        half(v, u, back);
    }
    long long run(int s, int t) {
        long long total = 0;
        int n = first.size();
        vector<int> path;
        while (true) {
            vector<int> level(n, -1), line{s};
            level[s] = 0;
            for (size_t i = 0; i < line.size() && level[t] < 0; i++) {
                int u = line[i];
                for (int e = first[u]; e != -1; e = nxt[e]) {
                    if (cap[e] > 0 && level[to[e]] < 0) {
                        level[to[e]] = level[u] + 1;
                        line.push_back(to[e]);
                    }
                }
            }
            if (level[t] < 0) return total;
            vector<int> at = first;
            path.clear();
            int u = s;
            while (true) {
                if (u == t) {
                    long long push = LLONG_MAX;
                    for (int e : path) push = min(push, cap[e]);
                    total += push;
                    int cut = 0;
                    for (int i = (int)path.size() - 1; i >= 0; i--) {
                        cap[path[i]] -= push;
                        cap[path[i] ^ 1] += push;
                        if (cap[path[i]] == 0) cut = i;
                    }
                    u = to[path[cut] ^ 1];
                    path.resize(cut);
                    continue;
                }
                int e = at[u];
                while (e != -1 && !(cap[e] > 0 && level[to[e]] == level[u] + 1)) e = nxt[e];
                at[u] = e;
                if (e != -1) {
                    path.push_back(e);
                    u = to[e];
                } else if (path.empty()) {
                    break;
                } else {
                    level[u] = -1;
                    u = to[path.back() ^ 1];
                    path.pop_back();
                }
            }
        }
    }
};

struct Line {
    long long w;
    vector<int> stops;
};

// The stops of a line are 0..n-1 in riding order. Return the q counts.
vector<long long> countCheapPairs(int n, const vector<Line>& lines, const vector<long long>& budgets) {
    Flow flow(n);
    for (auto& line : lines) {
        int k = line.stops.size();
        for (int i = 0; i < k; i++) flow.add(line.stops[i], line.stops[(i + 1) % k], line.w, 0);
    }
    const vector<long long> fresh = flow.cap;
    vector<long long> all;
    for (int a = 0; a < n; a++) {
        for (int b = a + 1; b < n; b++) {
            flow.cap = fresh;
            all.push_back(flow.run(a, b));
        }
    }
    sort(all.begin(), all.end());
    vector<long long> counts;
    for (long long x : budgets) counts.push_back(2 * (upper_bound(all.begin(), all.end(), x) - all.begin()));
    if (n > 0) return counts;
    vector<int> boss(n, 0);
    vector<long long> price(n, 0);
    for (int a = 1; a < n; a++) {
        flow.cap = fresh;
        price[a] = flow.run(a, boss[a]);  // viz: cut
        vector<char> side(n, 0);
        side[a] = 1;
        vector<int> todo{a};
        while (!todo.empty()) {
            int u = todo.back();
            todo.pop_back();
            for (int e = flow.first[u]; e != -1; e = flow.nxt[e]) {
                if (flow.cap[e] > 0 && !side[flow.to[e]]) {
                    side[flow.to[e]] = 1;
                    todo.push_back(flow.to[e]);
                }
            }
        }
        for (int b = a + 1; b < n; b++) {
            if (side[b] && boss[b] == boss[a]) boss[b] = a;
        }
    }
    // join the tree edges from the dearest to the cheapest
    vector<int> group(n), order;
    vector<long long> many(n, 1);
    for (int i = 0; i < n; i++) group[i] = i;
    for (int i = 1; i < n; i++) order.push_back(i);
    sort(order.begin(), order.end(), [&](int x, int y) { return price[x] > price[y]; });
    auto root = [&](int x) {
        while (group[x] != x) x = group[x];
        return x;
    };
    vector<pair<long long, long long>> steps;
    for (int a : order) {
        int x = root(a), y = root(boss[a]);
        if (many[x] < many[y]) swap(x, y);
        steps.push_back({price[a], 2 * many[x] * many[y]});
        group[y] = x;
        many[x] += many[y];
    }
    reverse(steps.begin(), steps.end());
    vector<long long> prices, upto{0};
    for (auto& [p, pairs] : steps) {
        prices.push_back(p);
        upto.push_back(upto.back() + pairs);
    }
    vector<long long> answer;
    for (long long x : budgets) {
        answer.push_back(upto[upper_bound(prices.begin(), prices.end(), x) - prices.begin()]);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<Line> lines(m);
    for (auto& line : lines) {
        int k;
        cin >> line.w >> k;
        line.stops.resize(k);
        for (int& x : line.stops) {
            cin >> x;
            x--;
        }
    }
    vector<long long> budgets(q);
    for (long long& x : budgets) cin >> x;
    vector<long long> answer = countCheapPairs(n, lines, budgets);
    for (int i = 0; i < q; i++) cout << answer[i] << (i + 1 < q ? ' ' : '\n');
    return 0;
}
