#include <bits/stdc++.h>
using namespace std;

// Walk the circle once from stop 1, then answer each ride with modulo arithmetic.
vector<long long> findStops(int n, const vector<int>& code, const vector<int>& nxt,
                            const vector<array<long long, 3>>& queries) {
    // order[i] is the i-th stop on the circle; pos[p] is where stop p sits in that order.
    vector<int> order;
    vector<int> pos(n + 1, 0);
    int p = 1;
    while (true) {
        pos[p] = (int)order.size();
        order.push_back(p);  // viz: walk
        p = nxt[p];
        if (p == 1) break;
    }
    vector<long long> ans;
    for (const auto& qr : queries) {
        long long a = qr[0], s = qr[1], t = qr[2];
        // Reduce s and t first: (s % n) * (t % n) < 3 * 10^4 * 3 * 10^4, no overflow.
        long long moves = (s % n) * (t % n) % n;
        int end = order[(pos[a] + moves) % n];  // viz: hop
        ans.push_back(code[end]);
    }
    return ans;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> code(n + 1), nxt(n + 1);
    for (int i = 1; i <= n; i++) cin >> code[i];
    for (int i = 1; i <= n; i++) cin >> nxt[i];
    int q;
    cin >> q;
    vector<array<long long, 3>> queries(q);
    for (auto& qr : queries) cin >> qr[0] >> qr[1] >> qr[2];
    vector<long long> ans = findStops(n, code, nxt, queries);
    string out;
    for (long long x : ans) {
        out += to_string(x);
        out += '\n';
    }
    cout << out;
    return 0;
}
