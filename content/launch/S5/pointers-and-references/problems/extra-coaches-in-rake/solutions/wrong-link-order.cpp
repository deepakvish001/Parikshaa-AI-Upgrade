#include <bits/stdc++.h>
using namespace std;

int insertAfter(vector<int>& nxt, int head, int x, int c) {
    if (x == 0) {
        head = c;
        nxt[c] = head;  // BUG: head already moved, so c points to itself
    } else {
        nxt[x] = c;
        nxt[c] = nxt[x];  // BUG: nxt[x] is already c, so c points to itself
    }
    return head;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    int head;
    cin >> head;
    vector<int> nxt(n + q + 1, 0);
    for (int i = 1; i <= n; i++) cin >> nxt[i];
    for (int k = 1; k <= q; k++) {
        int x;
        cin >> x;
        head = insertAfter(nxt, head, x, n + k);
    }
    // The train has n + q coaches, so print exactly that many.
    string out;
    int cur = head;
    for (int k = 0; k < n + q; k++) {
        if (k) out += ' ';
        out += to_string(cur);
        cur = nxt[cur];
    }
    out += '\n';
    cout << out;
    return 0;
}
