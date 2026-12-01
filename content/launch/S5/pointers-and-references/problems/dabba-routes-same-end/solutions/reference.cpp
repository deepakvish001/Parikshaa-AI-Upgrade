#include <bits/stdc++.h>
using namespace std;

// Walk to the last station of the route: the one whose arrow is 0 (null).
// Here we want to stop ON the last node, so the test is nxt[cur] != 0. start is never 0.
int lastNode(int start, const vector<int>& nxt) {
    int cur = start;
    while (nxt[cur] != 0) cur = nxt[cur];
    int tail = cur;  // viz: tail
    return tail;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, x, y;
        cin >> n >> x >> y;
        // val[i] is the area code of station i; equal codes do NOT mean the same station.
        vector<int> val(n + 1, 0), nxt(n + 1, 0);
        for (int i = 1; i <= n; i++) cin >> val[i];
        for (int i = 1; i <= n; i++) cin >> nxt[i];
        int tx = lastNode(x, nxt);
        int ty = lastNode(y, nxt);
        // Same node? Compare the station numbers (the identities), never val[tx] and val[ty].
        string ans = (tx == ty) ? "YES" : "NO";  // viz: compare
        out += ans;
        out += '\n';
    }
    cout << out;
    return 0;
}
