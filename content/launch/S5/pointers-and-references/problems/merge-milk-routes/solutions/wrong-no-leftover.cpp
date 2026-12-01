#include <bits/stdc++.h>
using namespace std;

int mergeRoutes(const vector<int>& tm, vector<int>& nxt, int a, int b) {
    int dummy = (int)nxt.size() - 1;
    int tail = dummy;
    while (a != 0 && b != 0) {
        if (tm[a] <= tm[b]) {
            nxt[tail] = a;
            tail = a;
            a = nxt[a];
        } else {
            nxt[tail] = b;
            tail = b;
            b = nxt[b];
        }
    }
    // BUG: no line for the leftover. tail keeps its old link, which is right only when the
    // leftover is on tail's own route; if tail came from the other route, the rest is lost.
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
