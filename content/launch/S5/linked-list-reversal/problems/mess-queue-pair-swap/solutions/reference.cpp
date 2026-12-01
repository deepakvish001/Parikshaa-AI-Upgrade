#include <bits/stdc++.h>
using namespace std;

// nxt[i] is the student behind student i (0 = none); slot n + 1 is spare and serves as a dummy
// node in front of the head. Swap each pair (1st and 2nd, 3rd and 4th, ...) by relinking and
// return the new head. A last student without a partner stays where he is.
int swapPairs(vector<int>& nxt, int n, int head) {
    int dummy = n + 1;
    nxt[dummy] = head;
    int tail = dummy;  // the last student of the part that is already done
    while (nxt[tail] != 0 && nxt[nxt[tail]] != 0) {
        int a = nxt[tail];
        int b = nxt[a];
        int after = nxt[b];  // save the rest of the queue before any arrow changes
        nxt[tail] = b;  // viz: swap
        nxt[b] = a;
        nxt[a] = after;
        tail = a;
    }
    return nxt[dummy];  // viz: done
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
        vector<int> v(n + 2, 0), nxt(n + 2, 0);
        for (int i = 1; i <= n; i++) cin >> v[i];
        for (int i = 1; i <= n; i++) cin >> nxt[i];
        head = swapPairs(nxt, n, head);
        for (int cur = head; cur != 0; cur = nxt[cur]) {
            out += to_string(v[cur]);
            out += nxt[cur] != 0 ? ' ' : '\n';
        }
    }
    cout << out;
    return 0;
}
