#include <bits/stdc++.h>
using namespace std;

// Wrong: no dummy node. The walk starts AT the head and always inserts after some node,
// so a runner faster than the current first runner is put second instead of first.
// (An empty board is handled, so only the "new fastest runner" case breaks.)
int insertSorted(const vector<int>& tm, vector<int>& nxt, int head, int node) {
    if (head == 0) {
        nxt[node] = 0;
        return node;
    }
    int prev = head;
    while (nxt[prev] != 0 && tm[nxt[prev]] <= tm[node]) prev = nxt[prev];
    nxt[node] = nxt[prev];
    nxt[prev] = node;
    return head;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        int n, q;
        cin >> n >> q;
        int m = n + q;
        vector<int> bib(m + 1, 0), tm(m + 1, 0), nxt(m + 1, 0);
        for (int i = 1; i <= n; i++) {
            cin >> bib[i] >> tm[i];
            nxt[i] = (i < n) ? i + 1 : 0;
        }
        int head = (n > 0) ? 1 : 0;
        for (int i = n + 1; i <= m; i++) {
            cin >> bib[i] >> tm[i];
            head = insertSorted(tm, nxt, head, i);
        }
        string line;
        for (int cur = head; cur != 0; cur = nxt[cur]) {
            if (!line.empty()) line += ' ';
            line += to_string(bib[cur]);
        }
        cout << line << '\n';
    }
    return 0;
}
