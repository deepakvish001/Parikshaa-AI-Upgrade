#include <bits/stdc++.h>
using namespace std;

// Return the fewest packets (at least one) whose total leaves r when divided by m, or -1.
int fewestPackets(int n, int m, int r, const vector<int>& a) {
    int far = n + 1;
    vector<int> best(m, far);
    for (int x : a) {
        vector<int> nxt = best;
        nxt[x % m] = 1;
        for (int v = 0; v < m; v++) {
            int u = (v + x % m) % m;
            nxt[u] = min(nxt[u], best[v] + 1);
        }
        best = nxt;  // viz: packet
    }
    return best[r] < far ? best[r] : -1;
}

int main() {
    int n, m, r;
    cin >> n >> m >> r;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << fewestPackets(n, m, r, a) << '\n';
    return 0;
}
