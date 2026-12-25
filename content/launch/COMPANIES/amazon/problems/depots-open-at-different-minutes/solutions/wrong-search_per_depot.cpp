#include <bits/stdc++.h>
using namespace std;
int main() {
    int R, C, k;
    cin >> R >> C >> k;
    vector<string> g(R);
    for (auto& s : g) cin >> s;
    int n = R * C;
    vector<long long> best(n, LLONG_MAX);
    vector<int> who(n, -1), dist(n), q;
    for (int i = 0; i < k; i++) {
        int r, c;
        long long t;
        cin >> r >> c >> t;
        fill(dist.begin(), dist.end(), -1);
        q.assign(1, (r - 1) * C + c - 1);
        dist[q[0]] = 0;
        for (size_t h = 0; h < q.size(); h++) {
            int u = q[h];
            if (t + dist[u] < best[u]) {
                best[u] = t + dist[u];
                who[u] = i;
            }
            int a = u / C, b = u % C;
            int nx[4] = {a + 1, a - 1, a, a}, ny[4] = {b, b, b + 1, b - 1};
            for (int d = 0; d < 4; d++) {
                int x = nx[d], y = ny[d];
                if (x >= 0 && x < R && y >= 0 && y < C && g[x][y] == '.' && dist[x * C + y] < 0) {
                    dist[x * C + y] = dist[u] + 1;
                    q.push_back(x * C + y);
                }
            }
        }
    }
    vector<int> total(k, 0);
    for (int u = 0; u < n; u++)
        if (who[u] >= 0) total[who[u]]++;
    for (int i = 0; i < k; i++) cout << total[i] << " ";
}
