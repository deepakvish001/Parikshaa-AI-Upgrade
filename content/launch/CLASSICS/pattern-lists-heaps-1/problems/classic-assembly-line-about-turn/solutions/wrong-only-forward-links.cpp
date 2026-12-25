#include <bits/stdc++.h>
using namespace std;

// prv[i] and nxt[i] are the links of node i, 0 means none. Return the new front.
int reverseList(int head, vector<int>& prv, vector<int>& nxt) {
    int newHead = 0;
    int cur = head;
    while (cur != 0) {
        int after = nxt[cur];
        nxt[cur] = prv[cur];
        newHead = cur;
        cur = after;
    }
    return newHead;
}

void walk(int at, const vector<int>& links, const vector<int>& roll) {
    int n = roll.size() - 1;
    for (int seen = 0; at != 0 && seen < n; seen++) {
        cout << (seen ? " " : "") << roll[at];
        at = links[at];
    }
    cout << '\n';
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> roll(n + 1, 0), prv(n + 1, 0), nxt(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        cin >> roll[i];
        prv[i] = i - 1;
        nxt[i] = i < n ? i + 1 : 0;
    }
    int head = reverseList(1, prv, nxt);
    walk(head, nxt, roll);
    walk(1, prv, roll);
    return 0;
}
