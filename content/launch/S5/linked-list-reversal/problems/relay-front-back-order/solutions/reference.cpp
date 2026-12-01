#include <bits/stdc++.h>
using namespace std;

// Turns every arrow of the chain from head around and returns the new head (0 = empty chain).
int reverseChain(vector<int>& nxt, int head) {
    int prev = 0, cur = head;
    while (cur != 0) {
        int after = nxt[cur];
        nxt[cur] = prev;
        prev = cur;
        cur = after;
    }
    return prev;
}

// nxt[i] is the runner after runner i (0 = none). Relinks the list into L1, Ln, L2, Ln-1, ...
void reorderLine(vector<int>& nxt, int head) {
    // 1. Middle: slow stops on the last runner of the first half (the first half has ceil(n / 2) runners).
    int slow = head, fast = head;
    while (nxt[fast] != 0 && nxt[nxt[fast]] != 0) {
        slow = nxt[slow];
        fast = nxt[nxt[fast]];
    }
    int second = nxt[slow];
    nxt[slow] = 0;  // viz: cut
    // 2. Reverse the second half, so its first runner is the old last runner Ln.
    second = reverseChain(nxt, second);
    // 3. Weave: one runner from the first half, then one from the reversed second half.
    int first = head;
    while (second != 0) {
        int aNext = nxt[first];
        int bNext = nxt[second];
        nxt[first] = second;
        nxt[second] = aNext;  // viz: weave
        first = aNext;
        second = bNext;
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
