#include <bits/stdc++.h>
using namespace std;

// Reverse the chain that starts at start (it ends at 0). Return the new first coach.
int reverseChain(vector<int>& nxt, int start) {
    int prev = 0;
    int cur = start;
    while (cur != 0) {
        int after = nxt[cur];
        nxt[cur] = prev;
        prev = cur;
        cur = after;
    }
    return prev;
}

bool isMirror(const vector<int>& val, vector<int>& nxt, int head) {
    // 1. Find the end of the first half: slow stops on the first middle coach.
    int slow = head;
    int fast = head;
    while (nxt[fast] != 0 && nxt[nxt[fast]] != 0) {
        slow = nxt[slow];
        fast = nxt[nxt[fast]];  // viz: half
    }
    // 2. Reverse the second half, so it can be read from the guard van towards the middle.
    int second = reverseChain(nxt, nxt[slow]);
    // 3. Compare the first half from the engine with the reversed second half.
    int p = head;
    int q = second;
    bool ok = true;
    while (q != 0) {
        if (val[p] != val[q]) {
            ok = false;  // viz: diff
            break;
        }
        p = nxt[p];
        q = nxt[q];  // viz: match
    }
    // 4. Put the train back the way it was.
    nxt[slow] = reverseChain(nxt, second);  // viz: restore
    return ok;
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
        out += isMirror(val, nxt, head) ? "YES\n" : "NO\n";
        // Walk the train again from the engine: it must be exactly as it was.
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
