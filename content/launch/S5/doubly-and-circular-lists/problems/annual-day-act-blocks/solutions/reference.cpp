#include <bits/stdc++.h>
using namespace std;

// Acts 1..n are the nodes of a doubly linked list with two sentinels:
// node 0 is HEAD (before the first act) and node n + 1 is TAIL (after the last act).
// Because HEAD is node 0, "c = 0" (move to the front) needs no special case.
vector<int> prv, nxt;

void moveBlock(int a, int b, int c) {
    // Cut the block a..b out: link the act before a to the act after b.
    int before = prv[a], after = nxt[b];
    nxt[before] = after;
    prv[after] = before;
    // Splice the block in right after c (c = 0 is HEAD, the front).
    int rest = nxt[c];
    nxt[c] = a;
    prv[a] = c;
    nxt[b] = rest;
    prv[rest] = b;  // viz: move
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    int tail = n + 1;
    prv.assign(n + 2, 0);
    nxt.assign(n + 2, 0);
    for (int k = 0; k <= tail; k++) {
        prv[k] = k - 1;
        nxt[k] = k + 1;
    }
    nxt[tail] = -1;
    for (int i = 0; i < m; i++) {
        int a, b, c;
        cin >> a >> b >> c;
        moveBlock(a, b, c);
    }
    string out;
    for (int k = nxt[0]; k != tail; k = nxt[k]) {
        if (!out.empty()) out += ' ';
        out += to_string(k);
    }
    out += '\n';
    cout << out;
    return 0;
}
