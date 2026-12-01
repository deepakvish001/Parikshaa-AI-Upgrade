#include <bits/stdc++.h>
using namespace std;

// |x| can be 2147483648, 1 more than INT_MAX. So widen first, then take the absolute value:
// llabs((long long)x). abs(x) on the int itself is undefined behaviour for INT_MIN.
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
        long long a = llabs((long long)x);                                     // viz: look
        if (a > best_abs) {  // strictly bigger: a tie keeps the earlier reading
            best_i = i + 1, best = x, best_abs = a;                            // viz: better
        }
    }
    cout << best_i << ' ' << best << ' ' << best_abs << '\n';
    return 0;
}
