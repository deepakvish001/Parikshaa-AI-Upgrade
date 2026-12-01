#include <bits/stdc++.h>
using namespace std;

// nxt[i] is the person behind person i (0 = none); people are 1..n.
// Returns the k-th person from the back, or 0 if the line has fewer than k people.
int kthFromEnd(const vector<int>& nxt, int head, int k) {
    int lead = head;
    // Open a gap of k: move lead k people back. If lead runs out first, the line is too short.
    for (int i = 0; i < k; i++) {
        if (lead == 0) return 0;  // viz: short
        lead = nxt[lead];  // viz: gap
    }
    // Move both at the same speed; the gap of k never changes.
    int trail = head;
    while (lead != 0) {
        trail = nxt[trail];
        lead = nxt[lead];  // viz: walk
    }
    // lead is one step past the last person, so trail is k people from the back.
    return trail;  // viz: found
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
        vector<int> val(n + 1, 0), nxt(n + 1, 0);
        for (int i = 1; i <= n; i++) cin >> val[i];
        for (int i = 1; i <= n; i++) cin >> nxt[i];
        int who = kthFromEnd(nxt, head, k);
        out += who != 0 ? to_string(val[who]) : string("none");
        out += '\n';
    }
    cout << out;
    return 0;
}
