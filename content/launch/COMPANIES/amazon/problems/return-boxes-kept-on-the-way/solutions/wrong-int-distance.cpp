#include <bits/stdc++.h>
using namespace std;

// Vectors are indexed 1..n. parent[i] and dist[i] matter for i >= 2.
// Returns {total van distance, boxes left outside depot 1}.
pair<long long, long long> moveReturns(int n, long long k, const vector<int>& parent, const vector<int>& dist,
                                       const vector<long long>& have, const vector<long long>& room) {
    vector<vector<int>> kids(n + 1);
    for (int i = 2; i <= n; i++) kids[parent[i]].push_back(i);
    vector<int> order = {1};
    for (size_t at = 0; at < order.size(); at++)
        for (int c : kids[order[at]]) order.push_back(c);
    vector<long long> got(n + 1, 0);
    int cost = 0;
    long long left = 0;
    for (int at = n - 1; at >= 0; at--) {
        int u = order[at];
        long long up = std::max(0LL, have[u] + got[u] - room[u]); // viz: send
        if (u == 1) {
            left = up;
        } else {
            cost += (up + k - 1) / k * dist[u];
            got[parent[u]] += up;
        }
    }
    return {cost, left};
}

int main() {
    int n;
    long long k;
    cin >> n >> k;
    vector<int> parent(n + 1, 0), dist(n + 1, 0);
    vector<long long> have(n + 1, 0), room(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int i = 2; i <= n; i++) cin >> dist[i];
    for (int i = 1; i <= n; i++) cin >> have[i];
    for (int i = 1; i <= n; i++) cin >> room[i];
    auto res = moveReturns(n, k, parent, dist, have, room);
    cout << res.first << " " << res.second << endl;
}
