#include <bits/stdc++.h>
using namespace std;

// nxt[i] is the student behind student i (0 = none); students are 1..n.
// Two spare slots are dummy fronts: n + 1 for the odd line, n + 2 for the even line.
int regroup(vector<int>& nxt, int head) {
    int n = (int)nxt.size() - 3;
    int oddDummy = n + 1, evenDummy = n + 2;
    int oddTail = oddDummy, evenTail = evenDummy;
    int cur = head, pos = 0;  // BUG: counts places from 0, so the first student lands in the even line
    while (cur != 0) {
        if (pos % 2 == 1) {
            nxt[oddTail] = cur;
            oddTail = cur;
        } else {
            nxt[evenTail] = cur;
            evenTail = cur;
        }
        cur = nxt[cur];
        pos++;
    }
    // Cut the even line, or its last student would still point into the old line.
    nxt[evenTail] = 0;
    nxt[oddTail] = nxt[evenDummy];
    return nxt[oddDummy];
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
        vector<int> val(n + 3, 0), nxt(n + 3, 0);
        for (int i = 1; i <= n; i++) cin >> val[i];
        for (int i = 1; i <= n; i++) cin >> nxt[i];
        head = regroup(nxt, head);
        for (int cur = head; cur != 0; cur = nxt[cur]) {
            out += to_string(val[cur]);
            out += nxt[cur] != 0 ? ' ' : '\n';
        }
    }
    cout << out;
    return 0;
}
