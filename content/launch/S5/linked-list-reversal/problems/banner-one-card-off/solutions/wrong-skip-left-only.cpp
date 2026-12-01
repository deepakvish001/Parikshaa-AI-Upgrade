#include <bits/stdc++.h>
using namespace std;

// Reverse the k cards that begin at start. The old start, now last of the run, is joined to the card
// that followed the run, so the chain stays whole. Returns the new first card of the run.
int reverseRun(vector<int>& nxt, int start, int k) {
    int prev = 0, cur = start;
    for (int step = 0; step < k; step++) {
        int after = nxt[cur];
        nxt[cur] = prev;
        prev = cur;
        cur = after;
    }
    nxt[start] = cur;
    return prev;
}

// Look at the `length` cards from `start`. Return the first offset t whose letter differs from the
// letter at offset length - 1 - t, or -1 if the window reads the same both ways.
// The back half is reversed to walk it forwards, and reversed again before returning.
int firstMismatch(vector<int>& nxt, const string& ch, int start, int length) {
    int half = length / 2;
    if (half == 0) return -1;
    int pre = start;
    for (int step = 0; step < length - half - 1; step++) pre = nxt[pre];  // pre = last card of the front part
    int back = reverseRun(nxt, nxt[pre], half);
    int res = -1;
    int p = start, q = back;
    for (int t = 0; t < half; t++) {
        if (ch[p] != ch[q]) {
            res = t;
            break;
        }
        p = nxt[p];
        q = nxt[q];
    }
    reverseRun(nxt, back, half);  // restore: nxt[pre] still points at the old start of the back half
    return res;
}

bool canFixWithOne(vector<int>& nxt, const string& ch, int n, int head) {
    int t = firstMismatch(nxt, ch, head, n);
    if (t == -1) return true;
    int nodeT = head;
    for (int step = 0; step < t; step++) nodeT = nxt[nodeT];
    int m = n - 2 * t - 1;  // the cards strictly between the two mismatched ones, plus one of them
    // BUG: greedy. At the first mismatch it only tries removing the LEFT card. Sometimes only removing
    // the right card works (c b b c c: remove the last c, not the b), and then it says NO.
    return firstMismatch(nxt, ch, nxt[nodeT], m) == -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, head;
        string s;
        cin >> n >> head >> s;
        string ch = " " + s;
        vector<int> nxt(n + 1, 0);
        for (int i = 1; i <= n; i++) cin >> nxt[i];
        out += canFixWithOne(nxt, ch, n, head) ? "YES\n" : "NO\n";
    }
    cout << out;
    return 0;
}
