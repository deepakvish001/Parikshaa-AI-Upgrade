#include <bits/stdc++.h>
using namespace std;

struct Walk {
    vector<int> order, up, tin;
};

// depth-first walk without recursion
Walk walk(int n, const vector<pair<int, int>>& links, int root) {
    vector<vector<int>> near(n + 1);
    for (auto [a, b] : links) {
        near[a].push_back(b);
        near[b].push_back(a);
    }
    Walk r;
    r.up.assign(n + 1, 0);
    r.tin.assign(n + 1, 0);
    vector<int> pos(n + 1, 0), stk = {root};
    r.order.push_back(root);
    r.tin[root] = 1;
    while (!stk.empty()) {
        int v = stk.back();
        if (pos[v] == (int)near[v].size()) {
            stk.pop_back();
            continue;
        }
        int x = near[v][pos[v]++];
        if (r.tin[x]) continue;
        r.order.push_back(x);
        r.tin[x] = (int)r.order.size();
        r.up[x] = v;
        stk.push_back(x);
    }
    return r;
}

// w[1..n] are the people, links holds the roads. Return the smallest difference or -1.
int fairestSplit(int n, const vector<int>& w, const vector<pair<int, int>>& links) {
    Walk t = walk(n, links, 1);
    mt19937_64 rng(2026);
    vector<unsigned long long> code(n + 1, 0);
    vector<int> crowd = w;
    vector<pair<unsigned long long, int>> cuts;
    for (auto [a, b] : links) {
        if (t.up[a] == b || t.up[b] == a) continue;
        unsigned long long x = rng();
        code[a] ^= x;
        code[b] ^= x;
        cuts.push_back({x, 0});
    }
    for (int i = n - 1; i > 0; i--) {
        int v = t.order[i], p = t.up[v];
        code[p] ^= code[v];
        crowd[p] += crowd[v];
        cuts.push_back({code[v], crowd[v]});
    }
    sort(cuts.begin(), cuts.end());
    int total = crowd[1], best = total, i = 0;
    for (int j = 0; j < (int)cuts.size(); j++) {
        auto [x, people] = cuts[j];
        int gap = total;
        if (x == 0) {
            gap = abs(total - 2 * people);
            for (int q = 0; q < j; q++) gap = min(gap, abs(total - 2 * (people - cuts[q].second)));
        } else {
            if (cuts[i].first != x) i = j;
            while (i + 1 < j && 2 * (people - cuts[i + 1].second) >= total) i++;
            for (int q = i; q <= i + 1 && q < j; q++) gap = min(gap, abs(total - 2 * (people - cuts[q].second)));
        }
        best = min(best, gap);  // viz: road
    }
    return best < total ? best : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> w(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> w[i];
    vector<pair<int, int>> links(m);
    for (auto& [a, b] : links) cin >> a >> b;
    cout << fairestSplit(n, w, links) << '\n';
    return 0;
}
