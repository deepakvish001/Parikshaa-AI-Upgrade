#include <bits/stdc++.h>
using namespace std;

// Wrong: the splice sets every next arrow, but forgets one prev arrow: the act that now
// comes right after the block (rest) still points back at c. The printed order (which
// follows next) looks fine at first, but a later move that starts its block at that act
// reads the wrong "before" and cuts the list in the wrong place.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    int tail = n + 1;
    vector<int> prv(n + 2), nxt(n + 2);
    for (int k = 0; k <= tail; k++) {
        prv[k] = k - 1;
        nxt[k] = k + 1;
    }
    nxt[tail] = -1;
    for (int i = 0; i < m; i++) {
        int a, b, c;
        cin >> a >> b >> c;
        int before = prv[a], after = nxt[b];
        nxt[before] = after;
        prv[after] = before;
        int rest = nxt[c];
        nxt[c] = a;
        prv[a] = c;
        nxt[b] = rest;
        // forgot: prv[rest] = b;
    }
    string out;
    int k = nxt[0];
    for (int printed = 0; printed < n && k >= 0 && k != tail; printed++) {
        if (!out.empty()) out += ' ';
        out += to_string(k);
        k = nxt[k];
    }
    out += '\n';
    cout << out;
    return 0;
}
