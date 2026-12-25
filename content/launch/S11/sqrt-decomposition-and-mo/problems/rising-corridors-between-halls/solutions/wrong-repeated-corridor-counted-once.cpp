#include <bits/stdc++.h>
using namespace std;

const int V = 10001;
const int S = 100;

struct Table {
    vector<int> one = vector<int>(V, 0), block = vector<int>(V / S + 1, 0);
    void put(int v, int by) {
        one[v] += by;
        block[v / S] += by;
    }
    int above(int t) const {
        int s = 0, cut = t / S;
        for (int b = cut + 1; b <= (V - 1) / S; b++) s += block[b];
        for (int v = t + 1; v < min(V, (cut + 1) * S); v++) s += one[v];
        return s;
    }
    int below(int t) const {
        int s = 0, cut = t / S;
        for (int b = 0; b < cut; b++) s += block[b];
        for (int v = cut * S; v < t; v++) s += one[v];
        return s;
    }
};

// value[v] is the coin of hall v (value[0] is unused). Corridor i goes from[i] -> to[i]; change j is (x[j], w[j]).
vector<long long> risingCounts(vector<int> value, const vector<int>& from, const vector<int>& to, const vector<int>& x, const vector<int>& w) {
    int n = value.size() - 1, m = from.size();
    vector<vector<int>> ahead(n + 1), behind(n + 1);
    for (int i = 0; i < m; i++) {
        ahead[from[i]].push_back(to[i]);
        behind[to[i]].push_back(from[i]);
    }
    for (int v = 1; v <= n; v++) {
        for (auto* list : {&ahead[v], &behind[v]}) {
            sort(list->begin(), list->end());
            list->erase(unique(list->begin(), list->end()), list->end());
        }
    }
    int limit = 2 * (int)sqrt((double)m) + 1;
    set<pair<int, int>> one;
    for (int i = 0; i < m; i++) one.insert({from[i], to[i]});
    vector<int> f2, t2;
    for (auto [a, b] : one) {
        f2.push_back(a);
        t2.push_back(b);
    }
    vector<int> id(n + 1, -1);
    int heavy = 0;
    for (int v = 1; v <= n; v++)
        if ((int)(ahead[v].size() + behind[v].size()) > limit) id[v] = heavy++;
    vector<Table> tables(2 * heavy);
    vector<vector<pair<int, int>>> told(n + 1);
    for (int h = 1; h <= n; h++) {
        if (id[h] < 0) continue;
        for (int side = 0; side < 2; side++) {
            int t = 2 * id[h] + side;
            for (int u : side ? behind[h] : ahead[h]) {
                tables[t].put(value[u], 1);
                if (!told[u].empty() && told[u].back().first == t) told[u].back().second++;
                else told[u].push_back({t, 1});
            }
        }
    }
    long long rising = 0;
    for (size_t i = 0; i < f2.size(); i++) rising += value[t2[i]] > value[f2[i]];
    vector<long long> answers;
    for (size_t j = 0; j < x.size(); j++) {
        int v = x[j], now = w[j], old = value[v];
        if (id[v] >= 0) {
            const Table& out = tables[2 * id[v]];
            const Table& in = tables[2 * id[v] + 1];
            rising += out.above(now) + in.below(now) - out.above(old) - in.below(old);
        } else {
            for (int u : ahead[v]) rising += (value[u] > now) - (value[u] > old);
            for (int u : behind[v]) rising += (value[u] < now) - (value[u] < old);
        }
        value[v] = now;
        for (auto [t, times] : told[v]) {
            tables[t].put(old, -times);
            tables[t].put(now, times);
        }
        answers.push_back(rising);  // viz: change
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<int> value(n + 1, 0), from(m), to(m), x(q), w(q);
    for (int i = 1; i <= n; i++) cin >> value[i];
    for (int i = 0; i < m; i++) cin >> from[i] >> to[i];
    for (int i = 0; i < q; i++) cin >> x[i] >> w[i];
    for (long long v : risingCounts(value, from, to, x, w)) cout << v << '\n';
    return 0;
}
