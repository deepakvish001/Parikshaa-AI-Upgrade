#include <bits/stdc++.h>
using namespace std;

static int reverseLinks(int head, vector<int>& nxt) {
    int prev = 0;
    while (head != 0) {
        int after = nxt[head];
        nxt[head] = prev;
        prev = head;
        head = after;
    }
    return prev;
}

// nxt[i] is the node after node i, 0 means none. Return the first node that stays.
int dropOutdone(int head, vector<int>& nxt, const vector<int>& val) {
    head = reverseLinks(head, nxt);
    int keep = head;
    int best = val[head];
    for (int cur = nxt[head]; cur != 0; cur = nxt[cur]) {  // viz: look
        if (val[cur] >= best) {
            best = val[cur];
            keep = cur;
        } else {
            nxt[keep] = nxt[cur];
        }
    }
    return reverseLinks(head, nxt);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> val(n + 1, 0), nxt(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        cin >> val[i];
        nxt[i] = i < n ? i + 1 : 0;
    }
    int at = dropOutdone(1, nxt, val);
    for (int seen = 0; at != 0 && seen < n; seen++) {
        cout << (seen ? " " : "") << val[at];
        at = nxt[at];
    }
    cout << '\n';
    return 0;
}
