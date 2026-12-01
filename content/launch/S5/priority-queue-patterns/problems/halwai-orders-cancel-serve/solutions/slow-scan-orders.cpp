#include <bits/stdc++.h>
using namespace std;

// Slow idea: no heap. Keep every order ever placed with its state, and on every serve scan
// all of them for the largest active amount. With 60000 orders placed and then 60000 serves,
// that is 60000 * 60000 = 3.6 * 10^9 checks.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<long long> amount(1, 0);
    vector<char> state(1, 1);  // 0 active, 1 served, 2 cancelled
    int active = 0;
    string out;
    for (int t = 0; t < q; t++) {
        char op;
        cin >> op;
        if (op == 'a') {
            long long x;
            cin >> x;
            amount.push_back(x);
            state.push_back(0);
            active++;
        } else if (op == 'c') {
            int oid;
            cin >> oid;
            if (state[oid] == 0) {
                state[oid] = 2;
                active--;
            }
        } else if (op == 's') {
            int best = -1;
            for (int i = 1; i < (int)amount.size(); i++) {
                if (state[i] == 0 && (best < 0 || amount[i] > amount[best])) best = i;
            }
            if (best < 0) {
                out += "EMPTY\n";
            } else {
                state[best] = 1;
                active--;
                out += to_string(best) + "\n";
            }
        } else {
            out += to_string(active) + "\n";
        }
    }
    cout << out;
    return 0;
}
