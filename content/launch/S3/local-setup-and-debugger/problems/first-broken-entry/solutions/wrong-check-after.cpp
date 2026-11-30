#include <bits/stdc++.h>
using namespace std;

// Applies a withdrawal or a transfer first and checks the balance afterwards: "if it went below
// zero, the entry was broken". The verdict is right, but the change is never undone, so the
// broken entry still moves the money.
map<int, long long> bal;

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
        bool ok;
        if (op == 'O') {
            ok = !bal.count(x);
            if (ok) bal[x] = 0;
        } else if (op == 'D') {
            ok = bal.count(x) > 0;
            if (ok) bal[x] += v;
        } else if (op == 'W') {
            ok = bal.count(x) > 0;
            if (ok) {
                bal[x] -= v;
                if (bal[x] < 0) ok = false;
            }
        } else {
            ok = bal.count(x) && bal.count(y) && x != y;
            if (ok) {
                bal[x] -= v;
                bal[y] += v;
                if (bal[x] < 0) ok = false;
            }
        }
        if (!ok && first == 0) first = i;
    }
    string out = first == 0 ? "ALL OK\n" : "BROKEN " + to_string(first) + "\n";
    out += to_string(bal.size()) + "\n";
    for (auto &[x, b] : bal) out += to_string(x) + " " + to_string(b) + "\n";
    cout << out;
    return 0;
}
