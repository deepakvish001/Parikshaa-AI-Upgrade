#include <bits/stdc++.h>
using namespace std;

int swapPairs(vector<int>& nxt, int n, int head) {
    int dummy = n + 1;
    nxt[dummy] = head;
    int tail = dummy;
    // BUG: checks only that one more student exists, not two. With an odd count the last student
    // becomes a with b = 0: nxt[tail] = 0 cuts him off (with real pointers this reads null->next).
    while (nxt[tail] != 0) {
        int a = nxt[tail];
        int b = nxt[a];
        int after = nxt[b];
        nxt[tail] = b;
        nxt[b] = a;
        nxt[a] = after;
        tail = a;
    }
    return nxt[dummy];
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
