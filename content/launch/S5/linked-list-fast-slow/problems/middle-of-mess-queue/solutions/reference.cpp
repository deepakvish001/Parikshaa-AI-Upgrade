#include <bits/stdc++.h>
using namespace std;

// nxt[i] is the student behind student i (0 = none); students are 1..n.
// slow moves one student per round, fast moves two.
int middleNode(const vector<int>& nxt, int head) {
    int slow = head;
    int fast = head;  // viz: start
    // Both checks are needed before the jump of two: fast must exist, and so must the one behind it.
    while (fast != 0 && nxt[fast] != 0) {
        slow = nxt[slow];
        fast = nxt[nxt[fast]];  // viz: move
    }
    // fast fell off the end (odd n: it stands on the last student; even n: it is 0).
    return slow;  // viz: found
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
        out += to_string(val[middleNode(nxt, head)]);
        out += '\n';
    }
    cout << out;
    return 0;
}
