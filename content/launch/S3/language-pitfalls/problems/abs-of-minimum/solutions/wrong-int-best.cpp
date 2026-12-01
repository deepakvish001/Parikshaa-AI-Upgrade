#include <bits/stdc++.h>
using namespace std;

// Bug: |x| is computed correctly in long long, but the best so far is kept in an int.
// For -2147483648 the value 2147483648 is stored in best_abs and becomes -2147483648
// (GCC converts modulo 2^32), so every later reading looks bigger and replaces it.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    int best_i = 0, best = 0, best_abs = -1;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        long long a = llabs((long long)x);
        if (a > best_abs) {
            best_i = i + 1, best = x, best_abs = a;
        }
    }
    cout << best_i << ' ' << best << ' ' << best_abs << '\n';
    return 0;
}
