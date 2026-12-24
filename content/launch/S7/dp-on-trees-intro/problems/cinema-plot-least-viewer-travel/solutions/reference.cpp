#include <bits/stdc++.h>
using namespace std;

// parent[i], length[i] for i = 2..n; viewers[i], plot[i] for i = 1..n. Return {village, cost}.
pair<int, long long> cinemaSpot(int n, const vector<int>& parent, const vector<int>& length,
                                const vector<int>& viewers, const vector<int>& plot) {
    vector<long long> below(viewers.begin(), viewers.end()), cost(n + 1, 0);
    for (int v = n; v >= 2; v--) below[parent[v]] += below[v];
    for (int v = 2; v <= n; v++) cost[1] += below[v] * length[v];
    for (int v = 2; v <= n; v++) {
        cost[v] = cost[parent[v]] + length[v] * (below[1] - 2 * below[v]);  // viz: move
    }
    int best = 0;
    for (int v = 1; v <= n; v++)
        if (plot[v] == 1 && (best == 0 || cost[v] < cost[best])) best = v;
    return {best, cost[best]};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> viewers(n + 1, 0), plot(n + 1, 0), parent(n + 1, 0), length(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> viewers[i];
    for (int i = 1; i <= n; i++) cin >> plot[i];
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int i = 2; i <= n; i++) cin >> length[i];
    auto [village, total] = cinemaSpot(n, parent, length, viewers, plot);
    cout << village << ' ' << total << '\n';
    return 0;
}
