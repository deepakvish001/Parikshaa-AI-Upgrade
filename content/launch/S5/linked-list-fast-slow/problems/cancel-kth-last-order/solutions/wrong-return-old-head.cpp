#include <bits/stdc++.h>
using namespace std;

int removeKthFromEnd(vector<int>& nxt, int head, int k) {
    int dummy = (int)nxt.size() - 1;
    nxt[dummy] = head;
    int lead = dummy, trail = dummy;
    for (int i = 0; i < k; i++) lead = nxt[lead];
    while (nxt[lead] != 0) {
        trail = nxt[trail];
        lead = nxt[lead];
    }
    nxt[trail] = nxt[nxt[trail]];
    // BUG: returns the old first order. When k = n the first order was the one removed,
    // but it still links to the rest, so the whole book prints unchanged.
    return head;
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
