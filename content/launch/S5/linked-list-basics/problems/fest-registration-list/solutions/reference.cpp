#include <bits/stdc++.h>
using namespace std;

// The pool: node i has value val[i] and next nxt[i]; node 0 is null.
vector<int> val, nxt;

// Add a node with value v at the end of the list. head and tail are changed in place.
void pushBack(int& head, int& tail, int v) {
    int node = (int)val.size();
    val.push_back(v);
    nxt.push_back(0);  // the new node is the last one: its next is null
    if (head == 0) {
        head = node;  // viz: first
    } else {
        nxt[tail] = node;  // viz: link
    }
    tail = node;  // the tail always moves to the new node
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
        int head = 0, tail = 0;
        for (int i = 0; i < n; i++) {
            int v;
            cin >> v;
            pushBack(head, tail, v);
        }
        int length = 0;
        string line;
        for (int cur = head; cur != 0; cur = nxt[cur]) {
            length++;
            line += to_string(val[cur]);  // viz: walk
            line += (nxt[cur] != 0 ? ' ' : '\n');
        }
        out += to_string(length);
        out += '\n';
        out += line;
    }
    cout << out;
    return 0;
}
