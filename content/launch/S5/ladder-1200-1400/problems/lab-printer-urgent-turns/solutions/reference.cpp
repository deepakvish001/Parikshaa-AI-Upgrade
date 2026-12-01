#include <bits/stdc++.h>
using namespace std;

// Jobs of the highest urgency left are printed next, in circle order, starting just after the
// last printed job. Lower jobs only rotate, so the circle order never changes.
vector<int> printTurns(const vector<int>& u) {
    int n = u.size();
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    // by urgency, highest first; inside one urgency by position
    sort(order.begin(), order.end(), [&](int a, int b) {
        if (u[a] != u[b]) return u[a] > u[b];
        return a < b;
    });
    vector<int> turn(n, 0);
    int t = 0, last = -1;  // position of the last printed job; the queue front is just after it
    for (int s = 0; s < n;) {
        int e = s;
        while (e < n && u[order[e]] == u[order[s]]) e++;
        // the first job of this level after the last printed one
        int k = upper_bound(order.begin() + s, order.begin() + e, last) - (order.begin() + s);
        int m = e - s;
        for (int r = 0; r < m; r++) {
            int j = order[s + (k + r) % m];
            t++;
            turn[j] = t;  // viz: print
        }
        last = order[s + (k + m - 1) % m];
        s = e;
    }
    return turn;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> u(n);
    for (auto& x : u) cin >> x;
    vector<int> turn = printTurns(u);
    string out;
    for (int i = 0; i < n; i++) {
        if (i) out += ' ';
        out += to_string(turn[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
