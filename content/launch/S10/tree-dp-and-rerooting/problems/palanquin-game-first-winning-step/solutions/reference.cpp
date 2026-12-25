#include <bits/stdc++.h>
using namespace std;

// Road i joins u[i] and v[i]. Return the answers for villages 1..n (index 0 of the result is village 1).
vector<int> firstWinningStep(int n, const vector<int>& u, const vector<int>& v) {
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < n - 1; i++) {
        adj[u[i]].push_back(v[i]);
        adj[v[i]].push_back(u[i]);
    }
    vector<int> parent(n + 1, 0), order = {1};
    for (int at = 0; at < (int)order.size(); at++) {
        int x = order[at];
        for (int y : adj[x])
            if (y != parent[x]) {
                parent[y] = x;
                order.push_back(y);
            }
    }
    vector<int> loseBelow(n + 1, 0);
    for (int at = n - 1; at >= 1; at--) {
        int c = order[at];
        if (loseBelow[c] == 0) loseBelow[parent[c]]++;  // viz: down
    }
    vector<int> total = loseBelow;
    vector<char> parentLoses(n + 1, 0);
    for (int at = 1; at < n; at++) {
        int c = order[at], p = parent[c];
        int others = total[p] - (loseBelow[c] == 0 ? 1 : 0);
        if (others == 0) {
            parentLoses[c] = 1;
            total[c]++;  // viz: up
        }
    }
    vector<int> answer(n, 0);
    for (int s = 1; s <= n; s++) {
        int best = 0;
        for (int y : adj[s]) {
            bool loses = y == parent[s] ? parentLoses[s] : loseBelow[y] == 0;
            if (loses && (best == 0 || y < best)) best = y;
        }
        answer[s - 1] = best;
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> u(n - 1), v(n - 1);
    for (int i = 0; i < n - 1; i++) cin >> u[i] >> v[i];
    vector<int> answer = firstWinningStep(n, u, v);
    for (int i = 0; i < n; i++) cout << answer[i] << (i + 1 == n ? '\n' : ' ');
    return 0;
}
