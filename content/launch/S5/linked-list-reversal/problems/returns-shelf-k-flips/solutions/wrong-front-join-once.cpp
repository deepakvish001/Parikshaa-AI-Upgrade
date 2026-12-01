#include <bits/stdc++.h>
using namespace std;

int reverseInGroups(vector<int>& nxt, int head, int k) {
    int newHead = 0, lastTail = 0, cur = head;
    while (true) {
        int probe = cur, count = 0;
        while (probe != 0 && count < k) {
            probe = nxt[probe];
            count++;
        }
        if (count < k) break;
        int first = cur, prev = 0;
        for (int step = 0; step < k; step++) {
            int after = nxt[cur];
            nxt[cur] = prev;
            prev = cur;
            cur = after;
        }
        nxt[first] = cur;  // the group's new last joins the rest
        if (newHead == 0) newHead = prev;
        // BUG: the previous group's last (lastTail) still points to this group's OLD first book;
        // the line nxt[lastTail] = prev is missing, so the books between are skipped.
        lastTail = first;
    }
    (void)lastTail;
    return newHead == 0 ? head : newHead;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, k, head;
        cin >> n >> k >> head;
        vector<int> nxt(n + 1, 0);
        for (int i = 1; i <= n; i++) cin >> nxt[i];
        head = reverseInGroups(nxt, head, k);
        for (int cur = head; cur != 0; cur = nxt[cur]) {
            out += to_string(cur);
            out += nxt[cur] != 0 ? ' ' : '\n';
        }
    }
    cout << out;
    return 0;
}
