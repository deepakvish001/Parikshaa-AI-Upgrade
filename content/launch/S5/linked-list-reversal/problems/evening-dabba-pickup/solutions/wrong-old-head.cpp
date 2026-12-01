#include <bits/stdc++.h>
using namespace std;

int reverseRoute(vector<int>& nxt, int head) {
    int prev = 0, cur = head;
    while (cur != 0) {
        int after = nxt[cur];
        nxt[cur] = prev;
        prev = cur;
        cur = after;
    }
    return head;  // BUG: the old first stop is now the last one and points to 0; the new first stop is prev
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
