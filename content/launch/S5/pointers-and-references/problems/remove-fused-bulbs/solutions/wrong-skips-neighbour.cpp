#include <bits/stdc++.h>
using namespace std;

int removeAll(const vector<int>& col, vector<int>& nxt, int head, int v) {
    int dummy = (int)nxt.size() - 1;
    nxt[dummy] = head;
    int prev = dummy;
    while (nxt[prev] != 0) {
        int cur = nxt[prev];
        if (col[cur] == v) nxt[prev] = nxt[cur];
        prev = nxt[prev];  // BUG: moves on even after a removal, so the new neighbour is never checked
    }
    return nxt[dummy];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, head, v;
        cin >> n >> head >> v;
        vector<int> col(n + 2, 0), nxt(n + 2, 0);
        for (int i = 1; i <= n; i++) cin >> col[i];
        for (int i = 1; i <= n; i++) cin >> nxt[i];
        head = removeAll(col, nxt, head, v);
        if (head == 0) {
            out += "EMPTY\n";
            continue;
        }
        for (int cur = head; cur != 0; cur = nxt[cur]) {
            out += to_string(cur);
            out += nxt[cur] != 0 ? ' ' : '\n';
        }
    }
    cout << out;
    return 0;
}
