#include <bits/stdc++.h>
using namespace std;

// Return how many weights in 1..m one order can have.
int countOrders(int n, int m, const vector<int>& w, const vector<int>& lo, const vector<int>& hi) {
    vector<char> can(m + 1, 0);
    can[0] = 1;
    for (int i = 0; i < n; i++) {
        long long x = w[i], a = lo[i], b = hi[i];
        if (a * x > m) continue;
        vector<char> nxt(m + 1, 0);
        for (int r = 0; r < x && r <= m; r++) {
            int inside = 0;
            for (long long j = 0, s = r; s <= m; j++, s += x) {
                if (j >= a) inside += can[s - a * x];
                if (j > b) inside -= can[s - (b + 1) * x];
                if (inside > 0) nxt[s] = 1;
            }
        }
        can = nxt;  // viz: kind
    }
    int total = 0;
    for (int s = 1; s <= m; s++) total += can[s];
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> w(n), lo(n), hi(n);
    for (int i = 0; i < n; i++) cin >> w[i] >> lo[i] >> hi[i];
    cout << countOrders(n, m, w, lo, hi) << '\n';
    return 0;
}
