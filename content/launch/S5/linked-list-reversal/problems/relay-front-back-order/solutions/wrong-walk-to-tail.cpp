#include <bits/stdc++.h>
using namespace std;

// Correct but slow: for each runner from the front, walk to the current last runner, unhook it and
// put it right after this runner. Each walk is long, so the whole thing is O(n^2).
void reorderLine(vector<int>& nxt, int head) {
    int cur = head;
    while (cur != 0 && nxt[cur] != 0 && nxt[nxt[cur]] != 0) {
        int beforeLast = cur;
        while (nxt[nxt[beforeLast]] != 0) beforeLast = nxt[beforeLast];
        int last = nxt[beforeLast];
        nxt[beforeLast] = 0;
        nxt[last] = nxt[cur];
        nxt[cur] = last;
        cur = nxt[last];
    }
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
        vector<int> nxt(n + 1, 0);
        for (int i = 1; i <= n; i++) cin >> nxt[i];
        reorderLine(nxt, head);
        for (int cur = head; cur != 0; cur = nxt[cur]) {
            out += to_string(cur);
            out += nxt[cur] != 0 ? ' ' : '\n';
        }
    }
    cout << out;
    return 0;
}
