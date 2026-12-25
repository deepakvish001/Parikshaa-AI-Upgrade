#include <bits/stdc++.h>
using namespace std;

// nxt[i] is the node after node i, 0 means none. Return the first node that stays.
int dropOutdone(int head, vector<int>& nxt, const vector<int>& val) {
    // TODO: your code here
    return head;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> val(n + 1, 0), nxt(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        cin >> val[i];
        nxt[i] = i < n ? i + 1 : 0;
    }
    int at = dropOutdone(1, nxt, val);
    for (int seen = 0; at != 0 && seen < n; seen++) {
        cout << (seen ? " " : "") << val[at];
        at = nxt[at];
    }
    cout << '\n';
    return 0;
}
