#include <bits/stdc++.h>
using namespace std;

// Bug: every answer is followed by a space instead of '\n', so all q answers land on 1 line.
// The numbers are right, but the judge compares line by line.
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
            cout << total << ' ';
        } else {
            cout << best << ' ' << best_day << ' ';
        }
    }
    cout << '\n';
    return 0;
}
