#include <bits/stdc++.h>
using namespace std;

// Two doubly linked lists in one array pool, most recently used first.
// Class 1 (regular): sentinels 0 (head) and 1 (tail). Class 2 (festival): sentinels 2 and 3.
// Every tray is one node; where[key] is its node (or -1 when it is not on the counter).
const int MAXKEY = 100000;
vector<int> tkey = {0, 0, 0, 0}, tval = {0, 0, 0, 0}, tcls = {0, 0, 0, 0};
vector<int> prv = {-1, 0, -1, 2}, nxt = {1, -1, 3, -1};
vector<int> where(MAXKEY + 1, -1);
int sz = 0, cap = 0;

int headOf(int cls) { return cls == 1 ? 0 : 2; }
int tailOf(int cls) { return cls == 1 ? 1 : 3; }

void unlinkNode(int node) {
    nxt[prv[node]] = nxt[node];
    prv[nxt[node]] = prv[node];
}

void addFront(int node, int cls) {
    int head = headOf(cls), first = nxt[head];
    prv[node] = head;
    nxt[node] = first;
    prv[first] = node;
    nxt[head] = node;
    tcls[node] = cls;
}

int getTray(int key) {
    int node = where[key];
    if (node == -1) {
        int value = -1;  // viz: miss
        return value;
    }
    // A hit is a use: move the tray to the front of its own class list.
    unlinkNode(node);
    addFront(node, tcls[node]);
    int value = tval[node];  // viz: hit
    return value;
}

void putTray(int key, int value, int cls) {
    int node = where[key];
    if (node != -1) {
        // Update: new value, maybe a new class; it is now the most recent of that class.
        unlinkNode(node);
        tval[node] = value;
        addFront(node, cls);  // viz: update
        return;
    }
    if (sz == cap) {
        // Evict the least recently used tray of class 1; only if there is none, of class 2.
        int victimCls = nxt[headOf(1)] != tailOf(1) ? 1 : 2;
        int victim = prv[tailOf(victimCls)];
        unlinkNode(victim);
        where[tkey[victim]] = -1;
        int gone = tkey[victim];  // viz: evict
        (void)gone;
        sz--;
    }
    node = (int)tkey.size();
    tkey.push_back(key);
    tval.push_back(value);
    tcls.push_back(cls);
    prv.push_back(-1);
    nxt.push_back(-1);
    addFront(node, cls);
    where[key] = node;
    sz++;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> cap >> q;
    string out;
    for (int i = 0; i < q; i++) {
        string op;
        cin >> op;
        if (op == "get") {
            int key;
            cin >> key;
            out += to_string(getTray(key));
            out += '\n';
        } else {
            int key, value, cls;
            cin >> key >> value >> cls;
            putTray(key, value, cls);
        }
    }
    cout << out;
    return 0;
}
