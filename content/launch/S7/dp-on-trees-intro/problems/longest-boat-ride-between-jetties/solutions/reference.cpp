#include <bits/stdc++.h>
using namespace std;

// parent[i], length[i] for i = 2..n; jetty[i] for i = 1..n.
long long longestRide(int n, const vector<int>& parent, const vector<int>& length, const vector<int>& jetty) {
    vector<long long> down(n + 1, -1);
    for (int v = 1; v <= n; v++)
        if (jetty[v] == 1) down[v] = 0;
    long long best = 0;
    for (int v = n; v >= 2; v--) {
        int p = parent[v];
        long long reach = down[v] >= 0 ? down[v] + length[v] : -1;  // viz: join
        if (reach >= 0 && down[p] >= 0) best = max(best, reach + down[p]);
        down[p] = max(down[p], reach);
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> jetty(n + 1, 0), parent(n + 1, 0), length(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> jetty[i];
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int i = 2; i <= n; i++) cin >> length[i];
    cout << longestRide(n, parent, length, jetty) << '\n';
    return 0;
}
