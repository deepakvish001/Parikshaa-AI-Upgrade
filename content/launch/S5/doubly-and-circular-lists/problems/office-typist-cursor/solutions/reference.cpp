#include <bits/stdc++.h>
using namespace std;

// The text is a doubly linked list in an array pool with two sentinels:
// node 0 is HEAD (before the first letter) and node 1 is TAIL (after the last letter).
// cur is the node just LEFT of the cursor (HEAD when the cursor is at the start).
const int HEAD = 0, TAIL = 1;
vector<char> ch = {0, 0};
vector<int> prv = {-1, HEAD}, nxt = {TAIL, -1};
int cur = HEAD;

void insertChar(char c) {
    // Put a new node between cur and the node after it; the cursor moves past it.
    int node = (int)ch.size();
    ch.push_back(c);
    int after = nxt[cur];
    prv.push_back(cur);
    nxt.push_back(after);
    nxt[cur] = node;
    prv[after] = node;
    cur = node;  // viz: insert
}

void backspace() {
    // Remove the node left of the cursor, if there is one (cur is not HEAD).
    if (cur == HEAD) return;
    int before = prv[cur];
    int after = nxt[cur];
    nxt[before] = after;
    prv[after] = before;
    cur = before;  // viz: back
}

void moveLeft() {
    if (cur != HEAD) {
        cur = prv[cur];  // viz: left
    }
}

void moveRight() {
    if (nxt[cur] != TAIL) {
        cur = nxt[cur];  // viz: right
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    ch.reserve(n + 2);
    prv.reserve(n + 2);
    nxt.reserve(n + 2);
    for (int i = 0; i < n; i++) {
        string cmd;
        cin >> cmd;
        if (cmd == "I") {
            string c;
            cin >> c;
            insertChar(c[0]);
        } else if (cmd == "B") {
            backspace();
        } else if (cmd == "L") {
            moveLeft();
        } else {
            moveRight();
        }
    }
    string text;
    for (int k = nxt[HEAD]; k != TAIL; k = nxt[k]) text += ch[k];
    cout << (text.empty() ? string("EMPTY") : text) << '\n';
    return 0;
}
