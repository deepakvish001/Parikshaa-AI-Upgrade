#include <bits/stdc++.h>
using namespace std;

// nxt[i] is the coach coupled behind coach i; 0 means "nothing behind".
int insertAfter(vector<int>& nxt, int head, int x, int c) {
    if (x == 0) {
        // Front: first hook c to the old first coach, only then move head.
        nxt[c] = head;
        head = c;  // viz: front
    } else {
        // After coach x: c first takes over what was behind x, then x points to c.
        nxt[c] = nxt[x];
        nxt[x] = c;  // viz: after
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
        int c = n + k;
        head = insertAfter(nxt, head, x, c);
    }
    string out;
    for (int cur = head; cur != 0; cur = nxt[cur]) {
        if (!out.empty()) out += ' ';
        out += to_string(cur);  // viz: walk
    }
    out += '\n';
    cout << out;
    return 0;
}
