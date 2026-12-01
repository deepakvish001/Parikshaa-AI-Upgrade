#include <bits/stdc++.h>
using namespace std;

// Coach at position p (1-based), found by walking from the head every time.
int coachAt(const vector<int>& nxt, int head, int p) {
    int cur = head;
    for (int step = 1; step < p; step++) cur = nxt[cur];
    return cur;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q, head;
    cin >> n >> q >> head;
    vector<int> nxt(n + 1, 0), label(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> nxt[i];
    for (int i = 1; i <= n; i++) label[i] = i;
    while (q--) {
        int l, r;
        cin >> l >> r;
        // SLOW: swaps the coach numbers at positions l + k and r - k, finding each position by a fresh
        // walk from the head. Each swap costs O(r), so one order costs O((r - l) * r): O(n^2) per order.
        for (int k = 0; l + k < r - k; k++) {
            int x = coachAt(nxt, head, l + k);
            int y = coachAt(nxt, head, r - k);
            int tmp = label[x];
            label[x] = label[y];
            label[y] = tmp;
        }
    }
    string out;
    for (int cur = head; cur != 0; cur = nxt[cur]) {
        out += to_string(label[cur]);
        out += nxt[cur] != 0 ? ' ' : '\n';
    }
    cout << out;
    return 0;
}
