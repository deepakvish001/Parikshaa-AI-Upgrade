#include <bits/stdc++.h>
using namespace std;

int reverseFirstK(vector<int>& nxt, int head, int k) {
    int prev = 0, cur = head;
    // BUG: counts from 1 with <=, plus one more round "to finish", so k + 1 batters are reversed;
    // the guard stops at the end of the order, so k = n still works.
    for (int step = 1; step <= k + 1 && cur != 0; step++) {
        int after = nxt[cur];
        nxt[cur] = prev;
        prev = cur;
        cur = after;
    }
    nxt[head] = cur;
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
