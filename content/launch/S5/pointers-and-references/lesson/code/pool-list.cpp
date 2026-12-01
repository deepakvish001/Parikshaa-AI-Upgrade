#include <bits/stdc++.h>
using namespace std;

// CP style: no new, no delete. Nodes live in arrays and a "pointer" is an index.
const int MAXN = 100;
int val[MAXN], nxt[MAXN];
int used = 0;            // how many nodes are taken from the pool
const int NIL = -1;      // plays the role of nullptr

int newNode(int v, int next) {
    val[used] = v;
    nxt[used] = next;
    return used++;
}

int main() {
    int head = NIL;
    for (int v : {30, 20, 10}) head = newNode(v, head);   // insert at the front
    for (int i = head; i != NIL; i = nxt[i]) cout << val[i] << " -> ";
    cout << "null\n";
    cout << "nodes used: " << used << ", head index: " << head << "\n";
    return 0;
}
