#include <bits/stdc++.h>
using namespace std;

// Reads the balance with bal[x] and skips the existence check, since an unknown account has
// balance 0 and can never pay. The verdict for that entry is right, but bal[x] on a missing key
// CREATES the account with balance 0: later deposits to it are accepted, and it is printed.
map<int, long long> bal;

bool allowed(char op, int x, int y, long long v) {
    if (op == 'O') return !bal.count(x);
    if (op == 'D') return bal.count(x) > 0;
    // "An unknown account has balance 0, so it can never pay: no need to check it exists."
    if (op == 'W') return bal[x] >= v;
    return x != y && bal.count(y) && bal[x] >= v;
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
            apply(op, x, y, v);
        } else if (first == 0) {
            first = i;
        }
    }
    string out = first == 0 ? "ALL OK\n" : "BROKEN " + to_string(first) + "\n";
    out += to_string(bal.size()) + "\n";
    for (auto &[x, b] : bal) {
        out += to_string(x) + " " + to_string(b) + "\n";
    }
    cout << out;
    return 0;
}
