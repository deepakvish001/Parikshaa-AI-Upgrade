#include <bits/stdc++.h>
using namespace std;

// Wrong: moveNext forgets to move prevNode along with cur.
// The playlist lives in an array pool: node k has the song val[k] and the link nxt[k] (-1 = none).
// Node 0 is a dummy in front of the first song. cur is the current song's node (-1 when the
// playlist is empty) and prev is the node just before it, so nxt[prev] == cur whenever cur != -1.
vector<int> val(1, 0), nxt(1, -1);
int prevNode = 0, cur = -1;

int newNode(int x) {
    val.push_back(x);
    nxt.push_back(-1);
    return (int)val.size() - 1;
}

void addAfter(int x) {
    int k = newNode(x);
    if (cur == -1) {
        // Empty playlist: x becomes the only song and the current one.
        nxt[0] = k;
        prevNode = 0;
        cur = k;
        return;
    }
    // Link x in right after cur. cur and prevNode do not change.
    nxt[k] = nxt[cur];
    nxt[cur] = k;
}

void deleteCurrent() {
    if (cur == -1) return;
    // Unlink cur: the node before it now points past it. O(1), because we kept prevNode.
    nxt[prevNode] = nxt[cur];
    if (nxt[prevNode] == -1) prevNode = 0;  // cur was the last song: start again from the first one
    cur = nxt[prevNode];
}

void moveNext() {
    if (cur == -1) return;
    if (nxt[cur] == -1) {
        prevNode = 0;
        cur = nxt[0];
    } else {
        cur = nxt[cur];  // BUG: cur moves on but prevNode stays behind, so it no longer sits just before cur
    }
}

void goFirst() {
    if (cur == -1) return;
    prevNode = 0;
    cur = nxt[0];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    val.reserve(n + q + 1);
    nxt.reserve(n + q + 1);
    int last = 0;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        int k = newNode(x);
        nxt[last] = k;
        last = k;
    }
    prevNode = 0;
    cur = nxt[0];
    string out;
    while (q--) {
        string c;
        cin >> c;
        if (c == "add") {
            int x;
            cin >> x;
            addAfter(x);
        } else if (c == "del") {
            deleteCurrent();
        } else if (c == "next") {
            moveNext();
        } else {
            goFirst();
        }
        out += to_string(cur != -1 ? val[cur] : 0);
        out += '\n';
    }
    if (nxt[0] == -1) {
        out += "EMPTY\n";
    } else {
        for (int k = nxt[0]; k != -1; k = nxt[k]) {
            out += to_string(val[k]);
            out += nxt[k] != -1 ? ' ' : '\n';
        }
    }
    cout << out;
    return 0;
}
