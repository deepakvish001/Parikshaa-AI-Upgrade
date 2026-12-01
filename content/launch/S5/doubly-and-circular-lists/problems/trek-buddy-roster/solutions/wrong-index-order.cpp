#include <bits/stdc++.h>
using namespace std;

// Wrong: assumes the list runs 1, 2, ..., n in index order, so it names the copy of card i
// as n + i. The copies are supposed to be numbered in LIST order, starting from the head.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, head;
    cin >> n >> head;
    vector<int> val(2 * n + 1), nxt(2 * n + 1), bud(2 * n + 1);
    for (int i = 1; i <= n; i++) cin >> val[i];
    for (int i = 1; i <= n; i++) cin >> nxt[i];
    for (int i = 1; i <= n; i++) cin >> bud[i];
    for (int i = 1; i <= n; i++) {
        val[n + i] = val[i];
        nxt[n + i] = nxt[i] ? n + nxt[i] : 0;
        bud[n + i] = bud[i] ? n + bud[i] : 0;
    }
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
