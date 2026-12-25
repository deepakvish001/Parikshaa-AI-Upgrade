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

// gain[1..n], km[1..n]. Return the answers in the order of the grants.
vector<long long> bestTotals(int n, const vector<long long>& gain, const vector<long long>& km, const vector<pair<int, int>>& rules, const vector<int>& grants) {
    const long long INF = 1000000000000000LL;
    typedef pair<long long, long long> Line;  // gains, kilometres
    int s = 0, t = n + 1;
    Flow flow(n + 2);
    for (int i = 1; i <= n; i++) {
        flow.add(s, i, 0, 0);
        flow.add(i, t, 0, 0);
    }
    for (auto [u, v] : rules) flow.add(u, v, INF, 0);
    vector<long long> empty = flow.cap;
    auto plan = [&](long long x) {
        flow.cap = empty;
        for (int i = 1; i <= n; i++) {
            long long worth = gain[i] + km[i] * x;
            if (worth > 0) flow.cap[4 * i - 4] = worth;
            else flow.cap[4 * i - 2] = -worth;
        }
        flow.run(s, t);
        vector<int> built{s};
        vector<bool> seen(n + 2, false);
        seen[s] = true;
        Line line(0, 0);
        for (size_t i = 0; i < built.size(); i++) {
            int u = built[i];
            line.first += gain[u];
            line.second += km[u];
            for (int e = flow.first[u]; e != -1; e = flow.nxt[e]) {
                if (flow.cap[e] > 0 && !seen[flow.to[e]]) {
                    seen[flow.to[e]] = true;
                    built.push_back(flow.to[e]);
                }
            }
        }
        return line;  // viz: plan
    };
    auto at = [](const Line& a, long long x) { return a.first + a.second * x; };
    struct Part {
        long long lo;
        Line a;
        long long hi;
        Line b;
    };
    if (!grants.empty()) {
        vector<long long> out;
        for (int x : grants) out.push_back(at(plan(x), x));
        return out;
    }
    long long low = *min_element(grants.begin(), grants.end());
    long long high = *max_element(grants.begin(), grants.end());
    Line last = plan(high);
    vector<Part> todo{{low, plan(low), high, last}};
    vector<long long> starts;
    vector<Line> lines;
    auto keep = [&](long long from, const Line& a) {
        starts.push_back(from);
        lines.push_back(a);
    };
    while (!todo.empty()) {
        auto [lo, a, hi, b] = todo.back();
        todo.pop_back();
        if (at(a, hi) == at(b, hi)) {
            keep(lo, a);
            continue;
        }
        if (at(a, lo) == at(b, lo)) {
            keep(lo, b);
            continue;
        }
        long long x = (a.first - b.first) / (b.second - a.second);
        if (x > lo) {
            Line c = plan(x);
            if (at(c, x) > at(a, x)) {
                todo.push_back({x, c, hi, b});
                todo.push_back({lo, a, x, c});
                continue;
            }
        }
        keep(lo, a);
        x++;
        if (x < hi) {
            Line c = plan(x);
            if (at(c, x) > at(b, x)) {
                todo.push_back({x, c, hi, b});
                continue;
            }
        }
        keep(x, b);
    }
    keep(high, last);
    vector<long long> answer;
    for (int x : grants) {
        int i = upper_bound(starts.begin(), starts.end(), (long long)x) - starts.begin() - 1;
        answer.push_back(at(lines[i], x));
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<long long> gain(n + 2, 0), km(n + 2, 0);
    for (int i = 1; i <= n; i++) cin >> gain[i];
    for (int i = 1; i <= n; i++) cin >> km[i];
    vector<pair<int, int>> rules(m);
    for (auto& r : rules) cin >> r.first >> r.second;
    vector<int> grants(q);
    for (int& x : grants) cin >> x;
    vector<long long> answer = bestTotals(n, gain, km, rules, grants);
    for (int i = 0; i < q; i++) cout << answer[i] << (i + 1 < q ? ' ' : '\n');
    return 0;
}
