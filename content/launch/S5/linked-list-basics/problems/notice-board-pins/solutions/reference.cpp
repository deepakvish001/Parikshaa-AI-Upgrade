#include <bits/stdc++.h>
using namespace std;

// The pool: node i has value val[i] and next nxt[i]; node 0 is null.
vector<int> val, nxt;

// Make a new node with value v in front of the list that starts at head. Return the new head.
int pushFront(int head, int v) {
    int node = (int)val.size();  // the next free slot of the pool
    val.push_back(v);
    nxt.push_back(head);  // the new node points to the old first node (0 if the list was empty)
    return node;  // viz: push
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        val.assign(1, 0);
        nxt.assign(1, 0);
        int head = 0;
        for (int i = 0; i < n; i++) {
            int v;
            cin >> v;
            head = pushFront(head, v);
        }
        for (int cur = head; cur != 0; cur = nxt[cur]) {
            out += to_string(val[cur]);  // viz: walk
            out += (nxt[cur] != 0 ? ' ' : '\n');
        }
    }
    cout << out;
    return 0;
}
