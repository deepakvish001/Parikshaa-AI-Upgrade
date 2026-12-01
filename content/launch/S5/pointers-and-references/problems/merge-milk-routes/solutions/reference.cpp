#include <bits/stdc++.h>
using namespace std;

// tm[i] is the time of packet i, nxt[i] the next packet on its route (0 = none).
// Index nxt.size() - 1 is a spare slot: a dummy packet in front of the merged route.
int mergeRoutes(const vector<int>& tm, vector<int>& nxt, int a, int b) {
    int dummy = (int)nxt.size() - 1;
    int tail = dummy;
    while (a != 0 && b != 0) {
        if (tm[a] <= tm[b]) {
            // <= sends route A first on equal times.
            nxt[tail] = a;
            tail = a;
            a = nxt[a];  // viz: take-a
        } else {
            nxt[tail] = b;
            tail = b;
            b = nxt[b];  // viz: take-b
        }
    }
    // One route is empty: hang the rest of the other one behind tail in one step.
    nxt[tail] = a != 0 ? a : b;  // viz: rest
    return nxt[dummy];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, a, b;
    cin >> n >> a >> b;
    vector<int> tm(n + 2, 0), nxt(n + 2, 0);
    for (int i = 1; i <= n; i++) cin >> tm[i];
    for (int i = 1; i <= n; i++) cin >> nxt[i];
    int head = mergeRoutes(tm, nxt, a, b);
    string out;
    for (int cur = head; cur != 0; cur = nxt[cur]) {
        out += to_string(cur);
        out += nxt[cur] != 0 ? ' ' : '\n';
    }
    cout << out;
    return 0;
}
