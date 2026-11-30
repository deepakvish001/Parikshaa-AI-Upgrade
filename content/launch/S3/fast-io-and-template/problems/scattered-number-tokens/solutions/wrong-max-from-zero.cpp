#include <bits/stdc++.h>
using namespace std;

// Bug: best starts at 0 and position 0. If every number is negative, no number is bigger than
// 0, so it prints "0 0" instead of the largest negative number and its position.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    long long total = 0, best = 0;
    int best_pos = 0;
    for (int i = 1; i <= n; i++) {
        long long x;
        cin >> x;
        total += x;
        if (x > best) {
            best = x;
            best_pos = i;
        }
    }
    cout << total << '\n' << best << ' ' << best_pos << '\n';
    return 0;
}
