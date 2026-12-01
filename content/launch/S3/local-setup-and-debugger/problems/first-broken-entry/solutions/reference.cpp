#include <bits/stdc++.h>
using namespace std;

// Check every rule BEFORE changing anything, and only read the map with count(): bal[x] on an
// unknown x would quietly create it with balance 0. Balances reach 10^5 * 10^9 = 10^14, so they
// are long long. A broken entry changes nothing; we remember only the first one.
map<int, long long> bal;

bool allowed(char op, int x, int y, long long v) {
    if (op == 'O') return !bal.count(x);
    if (op == 'D') return bal.count(x) > 0;
    if (op == 'W') return bal.count(x) && bal.find(x)->second >= v;
    return bal.count(x) && bal.count(y) && x != y && bal.find(x)->second >= v;
}

void apply(char op, int x, int y, long long v) {
    if (op == 'O') bal[x] = 0;
    else if (op == 'D') bal[x] += v;
    else if (op == 'W') bal[x] -= v;
    else {
        bal[x] -= v;
        bal[y] += v;
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    int first = 0;
    for (int i = 1; i <= n; i++) {
        char op;
        int x, y = 0;
        long long v = 0;
        cin >> op >> x;
        if (op == 'T') cin >> y >> v;
        else if (op != 'O') cin >> v;
        if (allowed(op, x, y, v)) {
            apply(op, x, y, v);                                                // viz: apply
        } else if (first == 0) {
            first = i;                                                         // viz: first
        }
    }
    string out = first == 0 ? "ALL OK\n" : "BROKEN " + to_string(first) + "\n";
    out += to_string(bal.size()) + "\n";
    for (auto &[x, b] : bal) {
        out += to_string(x) + " " + to_string(b) + "\n";                       // viz: list
    }
    cout << out;
    return 0;
}
