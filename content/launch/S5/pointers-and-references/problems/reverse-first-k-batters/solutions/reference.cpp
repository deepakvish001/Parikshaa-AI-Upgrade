#include <bits/stdc++.h>
using namespace std;

// nxt[i] is the batter after batter i in the order (0 = none). 1 <= k <= length of the order.
int reverseFirstK(vector<int>& nxt, int head, int k) {
    int prev = 0;
    int cur = head;
    for (int step = 0; step < k; step++) {
        int after = nxt[cur];  // save the rest before this arrow is turned around
        nxt[cur] = prev;  // viz: turn
        prev = cur;
        cur = after;
    }
    // prev is the old k-th batter, now first. The old first batter (head) is now k-th:
    // join it to cur, the first batter that was not reversed (0 if k is the whole order).
    nxt[head] = cur;  // viz: join
    return prev;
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
        head = reverseFirstK(nxt, head, k);
        for (int cur = head; cur != 0; cur = nxt[cur]) {
            out += to_string(cur);
            out += nxt[cur] != 0 ? ' ' : '\n';
        }
    }
    cout << out;
    return 0;
}
