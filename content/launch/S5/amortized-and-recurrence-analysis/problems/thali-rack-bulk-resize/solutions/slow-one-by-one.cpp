#include <bits/stdc++.h>
using namespace std;

// Slow idea: follow the rules thali by thali. Correct, but one command can bring 10^9 thalis,
// and there can be 5 * 10^4 commands.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    long long cap = 1, sz = 0, copies = 0;
    for (int i = 0; i < q; i++) {
        string op;
        long long k;
        cin >> op >> k;
        for (long long j = 0; j < k; j++) {
            if (op == "+") {
                if (sz == cap) {
                    copies += sz;
                    cap *= 2;
                }
                sz++;
            } else {
                sz--;
                if (cap > 1 && 4 * sz <= cap) {
                    copies += sz;
                    cap /= 2;
                }
            }
        }
    }
    cout << copies << ' ' << cap << '\n';
    return 0;
}
