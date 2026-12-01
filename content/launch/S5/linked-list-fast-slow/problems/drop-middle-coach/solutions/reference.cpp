#include <bits/stdc++.h>
using namespace std;

// nxt[i] is the coach behind coach i (0 = none); coaches are 1..n.
// Slot n + 1 is a dummy coach in front of the first one, so removing the first coach needs no special case.
int deleteMiddle(vector<int>& nxt, int head) {
    int dummy = (int)nxt.size() - 1;
    nxt[dummy] = head;
    int slow = dummy;
    int fast = head;  // viz: start
    // slow starts one place behind fast's start, so it stops just BEFORE the first middle.
    while (nxt[fast] != 0 && nxt[nxt[fast]] != 0) {
        slow = nxt[slow];
        fast = nxt[nxt[fast]];  // viz: move
    }
    int mid = nxt[slow];
    nxt[slow] = nxt[mid];  // viz: unlink
    return nxt[dummy];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, head;
        cin >> n >> head;
        vector<int> val(n + 2, 0), nxt(n + 2, 0);
        for (int i = 1; i <= n; i++) cin >> val[i];
        for (int i = 1; i <= n; i++) cin >> nxt[i];
        head = deleteMiddle(nxt, head);
        if (head == 0) out += "empty\n";
        for (int cur = head; cur != 0; cur = nxt[cur]) {
            out += to_string(val[cur]);
            out += nxt[cur] != 0 ? ' ' : '\n';
        }
    }
    cout << out;
    return 0;
}
