#include <bits/stdc++.h>
using namespace std;

static const long long MOD = 999983;
struct Table {
    int a[20][20];
};
static Table tables[61][6];
static long long sizes[61][6];

static Table times(const Table& a, const Table& b, int n) {
    Table c;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) {
            long long s = 0;
            for (int x = 0; x < n; x++) s += (long long)a.a[i][x] * b.a[x][j];
            c.a[i][j] = s % MOD;
        }
    return c;
}
struct Path {
    int kind, u, v;
};

// Return one count per length.
vector<int> countRoutes(int n, const vector<string>& words, int K, const vector<Path>& paths, const vector<long long>& lengths) {
    int k = words.size();
    const long long cap = 1000000000000000001LL;
    for (const Path& p : paths) tables[0][p.kind].a[p.u - 1][p.v - 1]++;
    for (int x = 0; x < k; x++) sizes[0][x] = 1;
    for (int t = 1; t <= K; t++)
        for (int x = 0; x < k; x++) {
            Table product = tables[t - 1][words[x][0] - 'a'];
            long long total = sizes[t - 1][words[x][0] - 'a'];
            for (size_t i = 1; i < words[x].size(); i++) {
                int y = words[x][i] - 'a';
                product = times(product, tables[t - 1][y], n);
                total = min(cap, total + sizes[t - 1][y]);
            }
            tables[t][x] = product;
            sizes[t][x] = total;
        }
    vector<int> answers;
    for (long long left : lengths) {
        vector<long long> ways(n, 0);
        ways[0] = 1;
        vector<pair<int, int>> todo = {{K, 0}};
        while (left > 0) {
            auto [t, x] = todo.back();
            todo.pop_back();
            if (sizes[t][x] <= left) {
                vector<long long> after(n, 0);
                for (int j = 0; j < n; j++) {
                    for (int i = 0; i < n; i++) after[j] += ways[i] * tables[t][x].a[i][j];
                    after[j] %= MOD;
                }
                ways = after;  // viz: take
                left -= sizes[t][x];
            } else {
                for (int i = (int)words[x].size() - 1; i >= 0; i--) todo.push_back({t - 1, words[x][i] - 'a'});
            }
        }
        answers.push_back(ways[n - 1]);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, K, q, m;
    cin >> n >> k >> K >> q;
    vector<string> words(k);
    for (auto& w : words) cin >> w;
    cin >> m;
    vector<Path> paths(m);
    for (auto& p : paths) {
        char c;
        cin >> c >> p.u >> p.v;
        p.kind = c - 'a';
    }
    vector<long long> lengths(q);
    for (auto& x : lengths) cin >> x;
    for (int a : countRoutes(n, words, K, paths, lengths)) cout << a << '\n';
    return 0;
}
