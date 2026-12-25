#include <bits/stdc++.h>
using namespace std;

struct Company {
    long long p, q, r;
    vector<int> stops;
};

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

// card[1..n], qr[1..n]; each company has p, q, r and its stops. Return the smallest sum.
long long cheapestGates(int n, const vector<int>& card, const vector<int>& qr, const vector<Company>& companies) {
    int m = companies.size();
    Flow flow(n + 2 * m + 2);
    int s = 0, t = n + 2 * m + 1;
    for (int i = 1; i <= n; i++) {
        flow.add(s, i, qr[i], 0);
        flow.add(i, t, card[i], 0);
    }
    int first = n + 1;
    for (const Company& c : companies) {
        int second = first + 1;
        flow.add(second, first, (long long)1e15, 0);
        for (int i : c.stops) {
            flow.add(first, i, min(c.p, c.r), 0);
            flow.add(i, second, min(c.q, c.r), 0);
        }
        first += 2;
    }
    return flow.run(s, t);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> card(n + 1), qr(n + 1);
    for (int i = 1; i <= n; i++) cin >> card[i];
    for (int i = 1; i <= n; i++) cin >> qr[i];
    vector<Company> companies(m);
    for (auto& c : companies) {
        int k;
        cin >> c.p >> c.q >> c.r >> k;
        c.stops.resize(k);
        for (int& x : c.stops) cin >> x;
    }
    cout << cheapestGates(n, card, qr, companies) << '\n';
    return 0;
}
