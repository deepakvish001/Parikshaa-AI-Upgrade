#include <bits/stdc++.h>
using namespace std;

// Bug: a >= best_abs. Every value is safe in long long, but on a tie the LATER reading
// replaces the earlier one, while the statement asks for the earliest.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    int best_i = 0, best = 0;
    long long best_abs = -1;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        long long a = llabs((long long)x);
        if (a >= best_abs) {
            best_i = i + 1, best = x, best_abs = a;
        }
    }
    cout << best_i << ' ' << best << ' ' << best_abs << '\n';
    return 0;
}
