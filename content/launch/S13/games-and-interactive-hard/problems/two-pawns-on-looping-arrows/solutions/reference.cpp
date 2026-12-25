#include <bits/stdc++.h>
using namespace std;

// Arrow i goes from a[i] to b[i]. Return {first wins, second wins, draws}.
array<long long, 3> countStarts(int n, int m, const vector<int>& a, const vector<int>& b) {
    vector<vector<int>> outOf(n + 1), into(n + 1);
    for (int i = 0; i < m; i++) {
        outOf[a[i]].push_back(b[i]);
        into[b[i]].push_back(a[i]);
    }
    vector<int> value(n + 1, -1), unsure(n + 1), ready;
    for (int v = 1; v <= n; v++) {
        unsure[v] = outOf[v].size();
        ready.push_back(v);
    }
    int level = 0;
    while (!ready.empty()) {
        vector<char> isReady(n + 1, 0), canReturn(n + 1, 0);
        for (int v : ready) isReady[v] = 1;
        vector<int> left = unsure, found;
        for (int v : ready)
            if (left[v] == 0) found.push_back(v);
        for (size_t i = 0; i < found.size(); i++) {
            int v = found[i];
            value[v] = level;  // viz: give
            for (int u : into[v]) {
                if (value[u] >= 0 || canReturn[u]) continue;
                canReturn[u] = 1;
                for (int w : into[u])
                    if (--left[w] == 0 && isReady[w] && !canReturn[w] && value[w] < 0) found.push_back(w);
            }
        }
        for (int v : found)
            for (int u : into[v]) unsure[u]--;
        vector<int> later;
        for (int v : ready)
            if (canReturn[v]) later.push_back(v);
        ready = later;
        level++;
    }
    vector<long long> many(level + 1, 0);
    vector<int> usedBy(level + 1, 0);
    long long calm = 0, first = 0, second = 0;
    for (int v = 1; v <= n; v++) {
        if (value[v] >= 0) {
            many[value[v]]++;
            calm++;
        }
    }
    for (long long x : many) second += x * x;
    first = calm * calm - second;
    for (int v = 1; v <= n; v++) {
        if (value[v] >= 0) continue;
        for (int u : outOf[v]) {
            int g = value[u];
            if (g >= 0 && usedBy[g] != v) {
                usedBy[g] = v;
                first += 2 * many[g];
            }
        }
    }
    return {first, second, (long long)n * n - first - second};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(m), b(m);
    for (int i = 0; i < m; i++) cin >> a[i] >> b[i];
    auto [first, second, draws] = countStarts(n, m, a, b);
    cout << first << ' ' << second << ' ' << draws << '\n';
    return 0;
}
