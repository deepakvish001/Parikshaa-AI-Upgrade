#include <bits/stdc++.h>
using namespace std;

// nxt and h are 1-based (index 0 unused); nxt[k] == 0 means kite k is the last one.
// Returns gap[1..n]: links from kite k to the first strictly higher kite after it, or 0.
vector<int> higherKiteGaps(int head, const vector<int>& nxt, const vector<int>& h) {
    int n = (int)h.size() - 1;
    // 1. Walk the string once and write down the kites in the order they are tied.
    vector<int> kites;
    kites.reserve(n);
    for (int k = head; k != 0; k = nxt[k]) kites.push_back(k);
    // 2. Monotonic stack of positions still waiting for a higher kite.
    vector<int> gap(n + 1, 0), stk;
    for (int pos = 0; pos < n; pos++) {
        int cur = h[kites[pos]];
        while (!stk.empty() && h[kites[stk.back()]] < cur) {
            int low = stk.back();
            stk.pop_back();
            gap[kites[low]] = pos - low;  // viz: found
        }
        stk.push_back(pos);  // viz: wait
    }
    return gap;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, head;
    cin >> n >> head;
    vector<int> nxt(n + 1, 0), h(n + 1, 0);
    for (int k = 1; k <= n; k++) cin >> nxt[k];
    for (int k = 1; k <= n; k++) cin >> h[k];
    vector<int> gap = higherKiteGaps(head, nxt, h);
    string out;
    for (int k = 1; k <= n; k++) {
        if (k > 1) out += ' ';
        out += to_string(gap[k]);
    }
    out += '\n';
    cout << out;
    return 0;
}
