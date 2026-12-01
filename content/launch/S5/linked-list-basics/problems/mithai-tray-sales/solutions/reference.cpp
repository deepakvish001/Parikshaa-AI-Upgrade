#include <bits/stdc++.h>
using namespace std;

// nxt[i] is the next node of node i; node 0 is null.
// The last slot of nxt is a spare node: a dummy in front of the head.
int deleteAt(vector<int>& nxt, int head, int p) {
    int dummy = (int)nxt.size() - 1;
    nxt[dummy] = head;
    int prev = dummy;
    // Walk p - 1 steps: prev stops on the node just before position p.
    for (int s = 0; s < p - 1; s++) {
        prev = nxt[prev];  // viz: step
    }
    int gone = nxt[prev];
    nxt[prev] = nxt[gone];  // viz: unlink
    return nxt[dummy];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, q;
        cin >> n >> q;
        vector<int> val(n + 2, 0), nxt(n + 2, 0);
        for (int i = 1; i <= n; i++) {
            cin >> val[i];
            nxt[i] = (i < n) ? i + 1 : 0;
        }
        int head = 1;
        for (int j = 0; j < q; j++) {
            int p;
            cin >> p;
            head = deleteAt(nxt, head, p);
        }
        if (head == 0) {
            out += "EMPTY\n";
            continue;
        }
        for (int cur = head; cur != 0; cur = nxt[cur]) {
            out += to_string(val[cur]);
            out += (nxt[cur] != 0 ? ' ' : '\n');
        }
    }
    cout << out;
    return 0;
}
