#include <bits/stdc++.h>
using namespace std;

// nxt[i] is the order after order i (0 = none); orders are 1..n, and 1 <= k <= n.
// Slot n + 1 is a dummy in front of the first order, so removing the first order needs no special case.
int removeKthFromEnd(vector<int>& nxt, int head, int k) {
    int dummy = (int)nxt.size() - 1;
    nxt[dummy] = head;
    int lead = dummy, trail = dummy;
    // Open a gap of k between trail and lead.
    for (int i = 0; i < k; i++) {
        lead = nxt[lead];  // viz: gap
    }
    // Stop when lead is ON the last order: then trail is just before the k-th from the end.
    while (nxt[lead] != 0) {
        trail = nxt[trail];
        lead = nxt[lead];  // viz: walk
    }
    nxt[trail] = nxt[nxt[trail]];  // viz: cut
    return nxt[dummy];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, head, k;
        cin >> n >> head >> k;
        vector<int> val(n + 2, 0), nxt(n + 2, 0);
        for (int i = 1; i <= n; i++) cin >> val[i];
        for (int i = 1; i <= n; i++) cin >> nxt[i];
        head = removeKthFromEnd(nxt, head, k);
        if (head == 0) out += "empty\n";
        for (int cur = head; cur != 0; cur = nxt[cur]) {
            out += to_string(val[cur]);
            out += nxt[cur] != 0 ? ' ' : '\n';
        }
    }
    cout << out;
    return 0;
}
