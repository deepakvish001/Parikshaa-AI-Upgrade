#include <bits/stdc++.h>
using namespace std;

typedef vector<vector<pair<int, int>>> Graph;

int spread(const Graph& g, int start, vector<char>& seen, int power) {
    vector<int> stack = {start};
    seen[start] = 1;
    int reached = 1;
    while (!stack.empty()) {
        int x = stack.back();
        stack.pop_back();
        for (auto [y, cost] : g[x]) {
            if (cost <= power && !seen[y]) {
                seen[y] = 1;
                stack.push_back(y);
                reached++;
            }
        }
    }
    return reached;
}
// belts holds {u, v, w}. Return {P, count}, or {-1, 0} when there is no answer.
pair<int, int> cheapestPower(int n, const vector<array<int, 3>>& belts) {
    Graph out(n + 1), back(n + 1);
    vector<int> levels = {0};
    for (auto& [u, v, w] : belts) {
        out[u].push_back({v, 0});
        back[v].push_back({u, 0});
        out[v].push_back({u, w});
        back[u].push_back({v, w});
        levels.push_back(w);
    }
    sort(levels.begin(), levels.end());
    auto good = [&](int power) {
        vector<char> seen(n + 1, 0);
        int root = 1;
        for (int s = 1; s <= n; s++) {
            if (!seen[s]) {
                root = s;
                spread(out, s, seen, power);
            }
        }
        vector<char> again(n + 1, 0), reverse(n + 1, 0);
        if (spread(out, root, again, power) < n) return 0;
        return spread(back, root, reverse, power);
    };
    if (!good(levels.back())) return {-1, 0};
    int low = -1, high = (int)levels.size() - 1;
    while (high - low > 1) {
        int mid = (low + high) / 2;
        if (good(levels[mid])) high = mid;  // viz: probe
        else low = mid;
    }
    return {levels[high], good(levels[high])};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 3>> belts(m);
    for (auto& b : belts) cin >> b[0] >> b[1] >> b[2];
    auto [power, count] = cheapestPower(n, belts);
    if (power < 0) cout << -1 << '\n';
    else cout << power << ' ' << count << '\n';
    return 0;
}
