#include <bits/stdc++.h>
using namespace std;

// Bug: get reads with store[k]. Every value is at least 1, so a 0 means "missing" and the
// printed line is right, but store[k] has just inserted k with the value 0. A later size counts
// that key, and a later del of it prints OK instead of MISSING.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    unordered_map<string, int> store;
    string out, op, k;
    for (int i = 0; i < q; i++) {
        cin >> op;
        if (op == "size") {
            out += to_string(store.size()) + "\n";
            continue;
        }
        cin >> k;
        if (op == "set") {
            int v;
            cin >> v;
            store[k] = v;
        } else if (op == "get") {
            int v = store[k];
            out += (v == 0 ? string("MISSING") : to_string(v)) + "\n";
        } else if (op == "del") {
            out += (store.erase(k) == 1 ? "OK\n" : "MISSING\n");
        } else {
            out += to_string(++store[k]) + "\n";
        }
    }
    cout << out;
    return 0;
}
