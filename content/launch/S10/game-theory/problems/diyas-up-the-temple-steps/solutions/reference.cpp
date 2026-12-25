#include <bits/stdc++.h>
using namespace std;

// p[v] is the parent of stone v (v >= 2); a[1..n] are the diyas. Return the number of winning moves.
int countWinningMoves(int n, int d, const vector<int>& p, const vector<int>& a) {
    vector<int> depth(n + 1, 0), head(n + 1, 0), nxt(n + 1, 0), path(n + 1, 0);
    int total = 0;
    for (int v = 2; v <= n; v++) {
        nxt[v] = head[p[v]];
        head[p[v]] = v;
        depth[v] = depth[p[v]] + 1;
        if (depth[v] / d % 2 == 1) total ^= a[v];
    }
    if (total == 0) return 0;
    vector<int> stack{1};
    int cnt = 0;
    while (!stack.empty()) {
        int v = stack.back();
        stack.pop_back();
        path[depth[v]] = v;
        for (int c = head[v]; c; c = nxt[c]) stack.push_back(c);
        if (depth[v] / d % 2 == 1) {  // viz: stone
            cnt += (a[v] ^ total) < a[v];
        } else if (depth[v] >= d) {
            int u = path[depth[v] - d];
            int need = (a[u] ^ total) - a[u];
            cnt += need > 0 && need <= a[v];
        }
    }
    return cnt;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d;
    cin >> n >> d;
    vector<int> p(n + 1, 0), a(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> p[i];
    for (int i = 1; i <= n; i++) cin >> a[i];
    cout << countWinningMoves(n, d, p, a) << '\n';
    return 0;
}
