#include <bits/stdc++.h>
using namespace std;

// depth[i] and nxt[i] describe buoy i (index 0 is unused). Return the length.
int deepestRun(int head, const vector<int>& depth, const vector<int>& nxt) {
    int best = 0, run = 0, before = 0;
    for (int at = head; at != 0; at = nxt[at]) {
        run = (run && depth[at] >= before) ? run + 1 : 1;  // viz: walk
        if (run > best) best = run;
        before = depth[at];
    }
    return best;
}

int main() {
    int n, head;
    cin >> n >> head;
    vector<int> depth(n + 1, 0), nxt(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> depth[i];
    for (int i = 1; i <= n; i++) cin >> nxt[i];
    cout << deepestRun(head, depth, nxt) << '\n';
    return 0;
}
