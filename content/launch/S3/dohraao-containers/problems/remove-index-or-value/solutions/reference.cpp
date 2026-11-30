#include <bits/stdc++.h>
using namespace std;

// vector<int> keeps the order and the repeats. erase(begin() + i) removes by position;
// find(...) gives the FIRST copy of a value, and erase(it) removes only that one copy.
// n and q are at most 5000, so O(n) per command is about 2.5 * 10^7 steps in total.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (auto &x : a) cin >> x;
    int missed = 0;
    string op;
    for (int k = 0; k < q; k++) {
        int x;
        cin >> op >> x;
        if (op == "drop-at") {
            int i = x - 1;                    // positions in the input start at 1
            a.erase(a.begin() + i);                                            // viz: at
        } else {
            auto it = find(a.begin(), a.end(), x);
            if (it != a.end()) {
                a.erase(it);                                                   // viz: value
            } else {
                missed++;                                                      // viz: miss
            }
        }
    }
    string out;
    for (size_t i = 0; i < a.size(); i++) {
        if (i) out += ' ';
        out += to_string(a[i]);
    }
    if (a.empty()) out = "EMPTY";
    out += '\n';
    cout << out;
    return 0;
}
