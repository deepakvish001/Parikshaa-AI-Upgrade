#include <bits/stdc++.h>
using namespace std;

// Bug: the sum is an int. 3 numbers of 10^9 already make 3000000000, past 2147483647.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    int total = 0, best = 0;
    int best_pos = 0;
    for (int i = 1; i <= n; i++) {
        int x;
        cin >> x;
        total += x;
        if (i == 1 || x > best) {
            best = x;
            best_pos = i;
        }
    }
    cout << total << '\n' << best << ' ' << best_pos << '\n';
    return 0;
}
