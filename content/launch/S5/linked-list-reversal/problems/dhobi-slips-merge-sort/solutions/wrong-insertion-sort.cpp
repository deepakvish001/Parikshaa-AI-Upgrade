#include <bits/stdc++.h>
using namespace std;

// Correct but slow: insertion sort on the list. Each slip is taken off the wire in order and put into a
// sorted chain after the last slip whose room number is not bigger (so ties keep their order). Finding
// that place walks the sorted chain from its head: O(n^2), about 5 * 10^9 steps when the wire is
// already sorted and has 10^5 slips.
int sortList(vector<int>& val, vector<int>& nxt, int head) {
    int sortedHead = 0;
    int cur = head;
    while (cur != 0) {
        int after = nxt[cur];
        if (sortedHead == 0 || val[cur] < val[sortedHead]) {
            nxt[cur] = sortedHead;
            sortedHead = cur;
        } else {
            int p = sortedHead;
            while (nxt[p] != 0 && val[nxt[p]] <= val[cur]) p = nxt[p];
            nxt[cur] = nxt[p];
            nxt[p] = cur;
        }
        cur = after;
    }
    return sortedHead;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<int> val(n + 1, 0), nxt(n + 1, 0);
        for (int i = 1; i <= n; i++) {
            cin >> val[i];
            nxt[i] = i < n ? i + 1 : 0;
        }
        int head = sortList(val, nxt, 1);
        for (int cur = head; cur != 0; cur = nxt[cur]) {
            out += to_string(cur);
            out += nxt[cur] != 0 ? ' ' : '\n';
        }
    }
    cout << out;
    return 0;
}
