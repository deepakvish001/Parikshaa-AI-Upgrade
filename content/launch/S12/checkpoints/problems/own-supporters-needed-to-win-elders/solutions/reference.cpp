#include <bits/stdc++.h>
using namespace std;

struct Group {
    vector<int> before;
    vector<long long> total;
    vector<vector<int>> table;
};

struct Query {
    int l, r;
    long long t;
};

vector<long long> fewestOwn(const vector<int>& v, const vector<Query>& queries) {
    int n = v.size();
    vector<Group> groups;
    for (int bits = 0; bits < 30; bits++) {
        vector<int> values, before(n + 1, 0);
        for (int i = 0; i < n; i++) {
            bool in = (v[i] >> bits) == 1;
            before[i + 1] = before[i] + in;  // viz: group
            if (in) values.push_back(v[i]);
        }
        if (values.empty()) continue;
        Group g;
        g.before = before;
        g.total.push_back(0);
        for (int x : values) g.total.push_back(g.total.back() + x);
        g.table.push_back(values);
        for (int half = 1; 2 * half <= (int)values.size(); half *= 2) {
            vector<int> row(g.table.back().size() - half);
            for (int i = 0; i < (int)row.size(); i++) row[i] = ::min(g.table.back()[i], g.table.back()[i + half]);
            g.table.push_back(row);
        }
        groups.push_back(g);
    }
    vector<long long> answers;
    for (const Query& qu : queries) {
        long long t = qu.t, own = 0, have = 0;
        for (const Group& g : groups) {
            if (have >= t) break;
            int lo = g.before[qu.l - 1], hi = g.before[qu.r];
            if (lo == hi) continue;
            int level = __lg(hi - lo);
            long long small = ::min(g.table[level][lo], g.table[level][hi - (1 << level)]);
            if (have < small) {
                long long need = ::min(small, t);
                own += need - have;
                have = need;
            }
            if (have >= t) break;
            have += g.total[hi] - g.total[lo];  // viz: join
        }
        if (have < t) own += t - have;
        answers.push_back(own);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> v(n);
    for (int& x : v) cin >> x;
    vector<Query> queries(q);
    for (auto& qu : queries) cin >> qu.l >> qu.r >> qu.t;
    for (long long x : fewestOwn(v, queries)) cout << x << '\n';
    return 0;
}
