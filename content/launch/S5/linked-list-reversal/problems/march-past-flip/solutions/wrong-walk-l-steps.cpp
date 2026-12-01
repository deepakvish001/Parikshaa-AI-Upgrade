#include <bits/stdc++.h>
using namespace std;

int reverseBetween(vector<int>& nxt, int n, int head, int l, int r) {
    int dummy = n + 1;
    nxt[dummy] = head;
    int before = dummy;
    // BUG: walks l steps instead of l - 1, so before is the student AT position l and the
    // stretch l + 1 .. r + 1 is reversed (cut short at the end of the line).
    for (int step = 0; step < l; step++) before = nxt[before];
    int first = nxt[before];
    if (first == 0) return nxt[dummy];
    int prev = 0, cur = first;
    for (int step = 0; step < r - l + 1 && cur != 0; step++) {
        int after = nxt[cur];
        nxt[cur] = prev;
        prev = cur;
        cur = after;
    }
    nxt[before] = prev;
    nxt[first] = cur;
    return nxt[dummy];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, head, l, r;
        cin >> n >> head >> l >> r;
        vector<int> v(n + 2, 0), nxt(n + 2, 0);
        for (int i = 1; i <= n; i++) cin >> v[i];
        for (int i = 1; i <= n; i++) cin >> nxt[i];
        head = reverseBetween(nxt, n, head, l, r);
        for (int cur = head; cur != 0; cur = nxt[cur]) {
            out += to_string(v[cur]);
            out += nxt[cur] != 0 ? ' ' : '\n';
        }
    }
    cout << out;
    return 0;
}
