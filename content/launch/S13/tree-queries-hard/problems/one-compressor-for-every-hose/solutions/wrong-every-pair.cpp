#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> p(n + 1, 0), dist(n + 1, 0), mark(n + 1, 0);
    vector<long long> a(n + 1), b(n + 1);
    for (int i = 2; i <= n; i++) cin >> p[i];
    for (int i = 1; i <= n; i++) cin >> a[i];
    for (int i = 1; i <= n; i++) cin >> b[i];
    vector<long long> need = a;
    for (int u = 1; u <= n; u++) {
        int d = 0;
        for (int x = u; x != 0; x = p[x]) {
            mark[x] = u;
            dist[x] = d++;
        }
        for (int v = 1; v <= n; v++) {
            if (mark[v] != u) dist[v] = dist[p[v]] + 1;
            need[v] = max(need[v], a[u] + b[u] * dist[v]);
        }
    }
    for (int i = 1; i <= n; i++) cout << need[i] << ' ';
    cout << '\n';
    return 0;
}
