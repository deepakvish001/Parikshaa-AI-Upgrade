#include <bits/stdc++.h>
using namespace std;

// CP form: nodes live in arrays, and a "pointer" is an index.
// Slot 0 is the dummy head. NIL (-1) plays the role of nullptr.
const int MAXN = 1000;
const int NIL = -1;
int val[MAXN], nxt[MAXN];
int used = 1;                                  // slot 0 is taken by the dummy

int newNode(int v) {
    val[used] = v;
    nxt[used] = NIL;
    return used++;
}

void insertAfter(int p, int v) {              // O(1), like p->next = new Node
    int n = newNode(v);
    nxt[n] = nxt[p];
    nxt[p] = n;
}

void eraseAfter(int p) {                      // O(1), no delete needed
    if (nxt[p] != NIL) nxt[p] = nxt[nxt[p]];
}

void show() {
    for (int i = nxt[0]; i != NIL; i = nxt[i]) cout << val[i] << " -> ";
    cout << "null\n";
}

int main() {
    nxt[0] = NIL;                              // empty list: dummy points to nothing
    insertAfter(0, 30);                        // insert at the front
    insertAfter(0, 10);                        // insert at the front again
    insertAfter(nxt[0], 20);                   // after the node holding 10
    show();
    eraseAfter(0);                             // delete the first real node
    show();
    eraseAfter(nxt[0]);                        // delete the node after 20
    show();
    cout << "slots used: " << used - 1 << " (erased slots are not reused)\n";
    return 0;
}
