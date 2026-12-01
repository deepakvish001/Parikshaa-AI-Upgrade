#include <bits/stdc++.h>
using namespace std;

// The template: cin and cout unsynced from C stdio, cin untied from cout, and '\n' (not endl),
// so cout keeps the answers in its buffer and writes them in big blocks. The buffer is flushed
// when main returns. The total reaches 10^14, so it is long long.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    long long total = 0, best = 0;
    int day = 0, best_day = 0;
    for (int i = 0; i < q; i++) {
        int kind;
        cin >> kind;
        if (kind == 1) {
            long long x;
            cin >> x;
            day++;
            total += x;
            if (x > best) {
                best = x;
                best_day = day;
            }
            cout << total << '\n';                                             // viz: sale
        } else {
            cout << best << ' ' << best_day << '\n';                           // viz: best
        }
    }
    return 0;
}
