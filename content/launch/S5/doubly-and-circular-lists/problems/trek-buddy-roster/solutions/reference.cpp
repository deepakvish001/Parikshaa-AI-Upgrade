#include <bits/stdc++.h>
using namespace std;

// The original cards are nodes 1..n (val[p], nxt[p], bud[p]; 0 = none).
// Make a deep copy as nodes n+1..2n: the k-th card of the list (k = 0 for the head)
// becomes node n + 1 + k. Every arrow of the copy must point into the copy.
void copyRoster(int n, int head, vector<int>& val, vector<int>& nxt, vector<int>& bud) {
    vector<int> newId(n + 1, 0);
    // Pass 1: walk the list once and give every card the id of its copy.
    // newId works as the map "old node -> its copy" (0 stays 0: none maps to none).
    int k = 0;
    for (int p = head; p != 0; p = nxt[p]) {
        int copy = n + 1 + k;
        newId[p] = copy;  // viz: make
        k++;
    }
    val.resize(2 * n + 1, 0);
    nxt.resize(2 * n + 1, 0);
    bud.resize(2 * n + 1, 0);
    // Pass 2: fill each copy with the value and the translated next and buddy arrows.
    for (int p = head; p != 0; p = nxt[p]) {
        int copy = newId[p];
        val[copy] = val[p];
        nxt[copy] = newId[nxt[p]];
        bud[copy] = newId[bud[p]];  // viz: link
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, head;
    cin >> n >> head;
    vector<int> val(n + 1), nxt(n + 1), bud(n + 1);
    for (int i = 1; i <= n; i++) cin >> val[i];
    for (int i = 1; i <= n; i++) cin >> nxt[i];
    for (int i = 1; i <= n; i++) cin >> bud[i];
    copyRoster(n, head, val, nxt, bud);
    int q;
    cin >> q;
    string out;
    for (int i = 0; i < q; i++) {
        string op;
        int x;
        cin >> op >> x;
        if (op == "val") out += to_string(val[x]) + "\n";
        else if (op == "bud") out += to_string(bud[x]) + "\n";
        else if (op == "nxt") out += to_string(nxt[x]) + "\n";
        else if (op == "setval") cin >> val[x];
        else cin >> bud[x];
    }
    cout << out;
    return 0;
}
