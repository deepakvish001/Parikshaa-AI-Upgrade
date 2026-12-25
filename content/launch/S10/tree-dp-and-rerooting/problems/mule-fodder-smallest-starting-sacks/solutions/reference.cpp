#include <bits/stdc++.h>
using namespace std;

// Arrays are indexed 1..n; par and eat are used from 2. Return the smallest starting load.
long long smallestStart(int n, const vector<int>& gift, const vector<int>& par, const vector<int>& eat) {
    vector<vector<pair<long long, long long>>> gains(n + 1), losses(n + 1);
    for (int v = n; v >= 1; v--) {
        long long cost = v > 1 ? eat[v] : 0;
        long long stock = gift[v] - cost;
        long long need = cost;
        sort(gains[v].begin(), gains[v].end());
        sort(losses[v].begin(), losses[v].end(), [](const pair<long long, long long>& a, const pair<long long, long long>& b) {
            return a.first + a.second > b.first + b.second;
        });
        for (auto& [want, change] : gains[v]) {
            need = ::max(need, want - stock);
            stock += change;  // viz: take_gain
        }
        for (auto& [want, change] : losses[v]) {
            need = ::max(need, want - stock);
            stock += change;  // viz: take_loss
        }
        stock -= cost;
        need = ::max(need, -stock);
        if (v == 1) return need;
        if (stock >= 0)
            gains[par[v]].push_back({need, stock});  // viz: branch_gain
        else
            losses[par[v]].push_back({need, stock});  // viz: branch_loss
    }
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> gift(n + 1), par(n + 1), eat(n + 1);
    for (int i = 1; i <= n; i++) cin >> gift[i];
    for (int i = 2; i <= n; i++) cin >> par[i];
    for (int i = 2; i <= n; i++) cin >> eat[i];
    cout << smallestStart(n, gift, par, eat) << '\n';
    return 0;
}
