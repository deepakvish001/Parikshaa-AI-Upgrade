#include <bits/stdc++.h>
using namespace std;

// Wrong: no dummy node. prev starts at the head and walks p - 2 steps, which is right for p >= 2.
// For p = 1 the loop does not run and the code still unlinks the node AFTER the head,
// so selling the first box removes the second one instead.
int deleteAt(vector<int>& nxt, int head, int p) {
    int prev = head;
    for (int s = 0; s < p - 2; s++) prev = nxt[prev];
    nxt[prev] = nxt[nxt[prev]];
    return head;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        int n, q;
        cin >> n >> q;
        vector<int> val(n + 1, 0), nxt(n + 1, 0);
        for (int i = 1; i <= n; i++) {
            cin >> val[i];
            nxt[i] = (i < n) ? i + 1 : 0;
        }
        int head = 1;
        for (int j = 0; j < q; j++) {
            int p;
            cin >> p;
            head = deleteAt(nxt, head, p);
            nxt[0] = 0;
        }
        string line;
        for (int cur = head; cur != 0; cur = nxt[cur]) {
            if (!line.empty()) line += ' ';
            line += to_string(val[cur]);
        }
        cout << (line.empty() ? "EMPTY" : line) << '\n';
    }
    return 0;
}
