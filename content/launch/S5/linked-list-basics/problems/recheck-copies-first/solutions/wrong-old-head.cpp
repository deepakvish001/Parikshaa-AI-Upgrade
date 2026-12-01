#include <bits/stdc++.h>
using namespace std;

// marks[i] is the mark on copy i, nxt[i] the copy after it (0 = none); copies are 1..n.
// Two spare slots are dummy fronts: n + 1 for the "below x" pile, n + 2 for the rest.
int partitionCopies(const vector<int>& marks, vector<int>& nxt, int head, int x) {
    int n = (int)nxt.size() - 3;
    int lowDummy = n + 1, highDummy = n + 2;
    int lowTail = lowDummy, highTail = highDummy;
    int cur = head;
    while (cur != 0) {
        if (marks[cur] < x) {
            nxt[lowTail] = cur;
            lowTail = cur;
        } else {
            nxt[highTail] = cur;
            highTail = cur;
        }
        cur = nxt[cur];
    }
    // Cut the second pile, or its last copy would still point into the old order.
    nxt[highTail] = 0;
    nxt[lowTail] = nxt[highDummy];
    return nxt[lowDummy];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, head, x;
        cin >> n >> head >> x;
        vector<int> marks(n + 3, 0), nxt(n + 3, 0);
        for (int i = 1; i <= n; i++) cin >> marks[i];
        for (int i = 1; i <= n; i++) cin >> nxt[i];
        partitionCopies(marks, nxt, head, x);  // BUG: keeps the old head, but the first copy may have moved back
        for (int cur = head; cur != 0; cur = nxt[cur]) {
            out += to_string(cur);
            out += nxt[cur] != 0 ? ' ' : '\n';
        }
    }
    cout << out;
    return 0;
}
