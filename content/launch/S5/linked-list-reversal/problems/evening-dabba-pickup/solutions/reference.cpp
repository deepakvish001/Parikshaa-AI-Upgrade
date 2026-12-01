#include <bits/stdc++.h>
using namespace std;

// nxt[i] is the stop after stop i on the morning route (0 = none). Turn every arrow around
// and return the new first stop.
int reverseRoute(vector<int>& nxt, int head) {
    int prev = 0;
    int cur = head;
    while (cur != 0) {
        int after = nxt[cur];  // save the rest of the route before this arrow is turned
        nxt[cur] = prev;  // viz: flip
        prev = cur;
        cur = after;
    }
    return prev;  // viz: done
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
        vector<int> v(n + 1, 0), nxt(n + 1, 0);
        for (int i = 1; i <= n; i++) cin >> v[i];
        for (int i = 1; i <= n; i++) cin >> nxt[i];
        head = reverseRoute(nxt, head);
        for (int cur = head; cur != 0; cur = nxt[cur]) {
            out += to_string(v[cur]);
            out += nxt[cur] != 0 ? ' ' : '\n';
        }
    }
    cout << out;
    return 0;
}
