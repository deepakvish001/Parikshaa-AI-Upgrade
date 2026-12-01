#include <bits/stdc++.h>
using namespace std;

// Slow idea: follow the dabbas one at a time with two counters. Correct, but a command can
// move 10^9 dabbas and there are 5 * 10^4 commands.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    long long a = 0, b = 0, gone = 0, moves = 0, best = 0;
    for (int i = 0; i < q; i++) {
        string op;
        cin >> op;
        long long before = moves;
        if (op == "+") {
            long long k;
            cin >> k;
            for (long long j = 0; j < k; j++) a++;
        } else if (op == "-") {
            long long k;
            cin >> k;
            for (long long j = 0; j < k; j++) {
                if (b == 0) {
                    while (a > 0) { a--; b++; moves++; }
                }
                b--;
                gone++;
            }
        } else {
            if (a + b == 0) cout << "EMPTY\n";
            else {
                if (b == 0) {
                    while (a > 0) { a--; b++; moves++; }
                }
                cout << gone + 1 << '\n';
            }
        }
        best = max(best, moves - before);
    }
    cout << moves << ' ' << best << '\n';
    return 0;
}
