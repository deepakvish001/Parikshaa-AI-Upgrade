#include <bits/stdc++.h>
using namespace std;

// nxt[i] is the book after book i (0 = none). Slot 0 is never a book, so it is the dummy:
// nxt[0] holds the first book, and the dummy is the "last book" before the first group.
int reverseInGroups(vector<int>& nxt, int head, int k) {
    nxt[0] = head;
    int groupPrev = 0;
    while (true) {
        // Are there k books after groupPrev? Walk at most k steps to find out.
        int probe = nxt[groupPrev];
        int count = 0;
        while (probe != 0 && count < k) {
            probe = nxt[probe];
            count++;
        }
        if (count < k) break;  // fewer than k left: this last group stays as it is
        int first = nxt[groupPrev];  // the old first of the group; it will be the group's last
        int prev = probe;  // start prev at the book after the group, so the group's last points there
        int cur = first;
        for (int step = 0; step < k; step++) {
            int after = nxt[cur];  // save the rest before this arrow is turned around
            nxt[cur] = prev;  // viz: turn
            prev = cur;
            cur = after;
        }
        nxt[groupPrev] = prev;  // viz: join
        groupPrev = first;
    }
    return nxt[0];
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
