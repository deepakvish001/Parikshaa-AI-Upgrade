#include <bits/stdc++.h>
using namespace std;

// Checks correctly, but never reverses the second half back, so the walk from the engine
// stops after the first half and one more coach.
int reverseChain(vector<int>& nxt, int start) {
    int prev = 0, cur = start;
    while (cur != 0) {
        int after = nxt[cur];
        nxt[cur] = prev;
        prev = cur;
        cur = after;
    }
    return prev;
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
        vector<int> val(n + 1, 0), nxt(n + 1, 0);
        for (int i = 1; i <= n; i++) cin >> val[i];
        for (int i = 1; i <= n; i++) cin >> nxt[i];
        int slow = head, fast = head;
        while (nxt[fast] != 0 && nxt[nxt[fast]] != 0) {
            slow = nxt[slow];
            fast = nxt[nxt[fast]];
        }
        int second = reverseChain(nxt, nxt[slow]);
        int p = head, q = second;
        bool ok = true;
        while (q != 0) {
            if (val[p] != val[q]) { ok = false; break; }
            p = nxt[p];
            q = nxt[q];
        }
        out += ok ? "YES\n" : "NO\n";
        bool first = true;
        for (int cur = head; cur != 0; cur = nxt[cur]) {
            if (!first) out += ' ';
            out += to_string(val[cur]);
            first = false;
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
