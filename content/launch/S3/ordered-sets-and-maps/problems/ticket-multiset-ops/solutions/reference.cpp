#include <bits/stdc++.h>
using namespace std;

// map<int, int> price -> number of tickets at that price. The keys stay sorted, so
// upper_bound(x) is the smallest price > x. count is 1 lookup, not a walk over the copies
// (multiset::count(x) walks every copy of x). A key leaves only when its last ticket is sold.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    map<int, int> desk;
    string out, op;
    for (int k = 0; k < q; k++) {
        int x;
        cin >> op >> x;
        if (op == "add") {
            desk[x]++;                                                         // viz: add
        } else if (op == "sell") {
            auto it = desk.find(x);
            if (it == desk.end()) {
                out += "NO\n";                                                 // viz: nosale
            } else {
                if (--it->second == 0) desk.erase(it);
                out += "YES\n";                                                // viz: sold
            }
        } else if (op == "count") {
            auto it = desk.find(x);
            out += to_string(it == desk.end() ? 0 : it->second) + '\n';        // viz: count
        } else {
            auto it = desk.upper_bound(x);
            out += (it == desk.end() ? string("NONE") : to_string(it->first)) + '\n';  // viz: above
        }
    }
    cout << out;
    return 0;
}
