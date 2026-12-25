#include <bits/stdc++.h>
using namespace std;

// Lane j joins a[j] and b[j]; tip i says crossing v[i] is d[i] minutes away. Return {count, smallest}.
pair<int, int> fittingPlaces(int n, const vector<int>& a, const vector<int>& b, const vector<int>& v, const vector<int>& d) {
    vector<vector<int>> near(n + 1);
    for (size_t j = 0; j < a.size(); j++) {
        near[a[j]].push_back(b[j]);
        near[b[j]].push_back(a[j]);
    }
    const int far = 1000000000;
    vector<int> top(n + 1, -far), second(n + 1, -far), low(n + 1, far);
    for (size_t i = 0; i < v.size(); i++) {
        top[v[i]] = max(top[v[i]], -d[i]);
        low[v[i]] = min(low[v[i]], -d[i]);
    }
    vector<int> parent(n + 1, 0), order = {1};
    for (size_t h = 0; h < order.size(); h++) {
        int x = order[h];
        for (int y : near[x])
            if (y != parent[x]) {
                parent[y] = x;
                order.push_back(y);
            }
    }
    vector<int> down = top;
    for (int h = n - 1; h > 0; h--) {
        int x = order[h], p = parent[x], value = down[x] + 1;
        if (value > down[p]) {
            second[p] = down[p];
            down[p] = value;
        } else if (value > second[p]) second[p] = value;
        low[p] = min(low[p], low[x] + 1);
    }
    vector<int> best = down;
    for (int h = 1; h < n; h++) {
        int x = order[h], p = parent[x];
        int other = down[p] == down[x] + 1 ? second[p] : down[p];
        other += 1;  // viz: up
        if (other > best[x]) {
            second[x] = best[x];
            best[x] = other;
        } else if (other > second[x]) second[x] = other;
        down[x] = best[x];
        low[x] = min(low[x], low[p] + 1);
    }
    int total = 0, first = 0;
    for (int x = 1; x <= n; x++)
        if (best[x] == 0 && low[x] == 0) {
            total++;
            if (first == 0) first = x;
        }
    return {total, first};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n - 1), b(n - 1), v(k), d(k);
    for (int j = 0; j < n - 1; j++) cin >> a[j] >> b[j];
    for (int i = 0; i < k; i++) cin >> v[i] >> d[i];
    auto [total, first] = fittingPlaces(n, a, b, v, d);
    cout << total << ' ' << first << '\n';
    return 0;
}
