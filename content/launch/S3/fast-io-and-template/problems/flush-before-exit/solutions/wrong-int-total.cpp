#include <bits/stdc++.h>
using namespace std;

// Bug: the running total is an int. 1 day fits (x is at most 10^9), but 3 days of 10^9 make
// 3000000000, past 2147483647, and the total wraps to a negative number.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    int total = 0, best = 0;
    int day = 0, best_day = 0;
    for (int i = 0; i < q; i++) {
        int kind;
        cin >> kind;
        if (kind == 1) {
            int x;
            cin >> x;
            day++;
            total += x;
            if (x > best) {
                best = x;
                best_day = day;
            }
            cout << total << '\n';
        } else {
            cout << best << ' ' << best_day << '\n';
        }
    }
    return 0;
}
