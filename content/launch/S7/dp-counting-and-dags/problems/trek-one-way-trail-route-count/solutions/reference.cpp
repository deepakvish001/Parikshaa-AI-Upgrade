#include <bits/stdc++.h>
using namespace std;

// trail i goes from a[i] to b[i], with a[i] < b[i]. Return the routes from 1 to n mod 1000000007.
int countRoutes(int n, const vector<int>& a, const vector<int>& b) {
    vector<vector<int>> out(n + 1);
    for (size_t i = 0; i < a.size(); i++) out[a[i]].push_back(b[i]);
    vector<long long> ways(n + 1, 0);
    ways[1] = 1;
    for (int u = 1; u <= n; u++) {
        for (int v : out[u]) {
            ways[v] = (ways[v] + ways[u]) % 1000000007;  // viz: push
        }
    }
    return (int)ways[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(m), b(m);
    for (int i = 0; i < m; i++) cin >> a[i] >> b[i];
    cout << countRoutes(n, a, b) << '\n';
    return 0;
}
