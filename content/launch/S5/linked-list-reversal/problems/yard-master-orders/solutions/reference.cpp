#include <bits/stdc++.h>
using namespace std;

// nxt[i] is the coach behind coach i (0 = none); slot n + 1 is spare and serves as a dummy in
// front of the head. Reverse positions l..r (1-based) by relinking and return the new head.
int flipStretch(vector<int>& nxt, int n, int head, int l, int r) {
    int dummy = n + 1;
    nxt[dummy] = head;
    int before = dummy;
    for (int step = 0; step < l - 1; step++) before = nxt[before];
    int first = nxt[before];
    int prev = 0;
    int cur = first;
    for (int step = 0; step < r - l + 1; step++) {
        int after = nxt[cur];  // save the rest before this arrow is turned
        nxt[cur] = prev;  // viz: flip
        prev = cur;
        cur = after;
    }
    nxt[before] = prev;  // viz: stitch
    nxt[first] = cur;
    return nxt[dummy];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q, head;
    cin >> n >> q >> head;
    vector<int> nxt(n + 2, 0);
    for (int i = 1; i <= n; i++) cin >> nxt[i];
    while (q--) {
        int l, r;
        cin >> l >> r;
        head = flipStretch(nxt, n, head, l, r);
    }
    string out;
    for (int cur = head; cur != 0; cur = nxt[cur]) {
        out += to_string(cur);
        out += nxt[cur] != 0 ? ' ' : '\n';
    }
    cout << out;
    return 0;
}
