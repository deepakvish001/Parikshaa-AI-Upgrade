#include <bits/stdc++.h>
using namespace std;

int findBoss(vector<int>& boss, int x) {
    while (boss[x] != x) {
        boss[x] = boss[boss[x]];
        x = boss[x];
    }
    return x;
}

// Road j joins a[j] and b[j] with heat w[j]. Return the n totals for k = 1..n.
vector<long long> labDamage(int n, const vector<int>& a, const vector<int>& b, const vector<int>& w) {
    vector<int> boss(n + 1), size(n + 1, 1), heat(n + 1, 0), order(w.size());
    for (int i = 0; i <= n; i++) boss[i] = i;
    for (size_t j = 0; j < w.size(); j++) order[j] = j;
    sort(order.begin(), order.end(), [&](int i, int j) { return w[i] < w[j]; });
    vector<long long> best(n + 1, 0), paths, totals;
    long long everything = 0;
    for (int j : order) {
        int x = findBoss(boss, a[j]), y = findBoss(boss, b[j]);
        if (x == y) continue;
        long long stepX = (long long)size[x] * (w[j] - heat[x]);
        long long stepY = (long long)size[y] * (w[j] - heat[y]);
        everything += stepX + stepY;
        long long keep = best[x] + stepX, drop = best[y] + stepY;
        if (keep < drop) swap(keep, drop);
        paths.push_back(drop);  // viz: merge
        if (size[x] < size[y]) swap(x, y);
        boss[y] = x;
        size[x] += size[y];
        heat[x] = w[j];
        best[x] = keep;
    }
    paths.push_back(best[findBoss(boss, 1)]);
    reverse(paths.begin(), paths.end());
    for (long long value : paths) {
        everything -= value;
        totals.push_back(everything);
    }
    return totals;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(m), b(m), w(m);
    for (int j = 0; j < m; j++) cin >> a[j] >> b[j] >> w[j];
    for (long long x : labDamage(n, a, b, w)) cout << x << ' ';
    cout << '\n';
    return 0;
}
