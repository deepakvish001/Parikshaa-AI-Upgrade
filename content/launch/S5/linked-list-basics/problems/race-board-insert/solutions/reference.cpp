#include <bits/stdc++.h>
using namespace std;

// tm[i] is the time of runner node i, nxt[i] the next node (0 = null).
// The last slot of nxt is a spare node: a dummy in front of the head.
int insertSorted(const vector<int>& tm, vector<int>& nxt, int head, int node) {
    int dummy = (int)nxt.size() - 1;
    nxt[dummy] = head;
    int prev = dummy;
    // Move past every runner whose time is <= the new time: ties stay ahead of the newcomer.
    while (nxt[prev] != 0 && tm[nxt[prev]] <= tm[node]) {
        prev = nxt[prev];  // viz: pass
    }
    nxt[node] = nxt[prev];  // the new node points to the first slower runner (or null)
    nxt[prev] = node;  // viz: link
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
        int m = n + q;
        vector<int> bib(m + 2, 0), tm(m + 2, 0), nxt(m + 2, 0);
        // The board as it is: nodes 1..n, already in order.
        for (int i = 1; i <= n; i++) {
            cin >> bib[i] >> tm[i];
            nxt[i] = (i < n) ? i + 1 : 0;
        }
        int head = (n > 0) ? 1 : 0;
        // The new runners: nodes n+1..n+q, inserted one by one.
        for (int i = n + 1; i <= m; i++) {
            cin >> bib[i] >> tm[i];
            head = insertSorted(tm, nxt, head, i);
        }
        for (int cur = head; cur != 0; cur = nxt[cur]) {
            out += to_string(bib[cur]);
            out += (nxt[cur] != 0 ? ' ' : '\n');
        }
    }
    cout << out;
    return 0;
}
