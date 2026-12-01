#include <bits/stdc++.h>
using namespace std;

// tok[i] is the token on slip i, nxt[i] the slip after it (0 = none).
// The tokens never go down along the chain, so equal tokens sit next to each other.
// Keep the first slip of every token; return how many slips were unlinked.
int removeDuplicates(const vector<int>& tok, vector<int>& nxt, int head) {
    int removed = 0;
    int cur = head;
    while (nxt[cur] != 0) {
        int after = nxt[cur];
        if (tok[after] == tok[cur]) {
            nxt[cur] = nxt[after];
            removed++;
        }
        cur = nxt[cur];  // BUG: moves on even after a removal, so a third copy is never compared with cur
    }
    return removed;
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
        vector<int> tok(n + 1, 0), nxt(n + 1, 0);
        for (int i = 1; i <= n; i++) cin >> tok[i];
        for (int i = 1; i <= n; i++) cin >> nxt[i];
        int removed = removeDuplicates(tok, nxt, head);
        out += to_string(removed);
        out += '\n';
        for (int cur = head; cur != 0; cur = nxt[cur]) {
            out += to_string(tok[cur]);
            out += nxt[cur] != 0 ? ' ' : '\n';
        }
    }
    cout << out;
    return 0;
}
