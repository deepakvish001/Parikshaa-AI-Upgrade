#include <bits/stdc++.h>
using namespace std;

// Mistake: subtracts the stretches with peak <= L instead of peak <= L - 1 (uses <= L where it
// needs < L), so a stretch whose peak is exactly L is thrown away.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long L, R;
    cin >> n >> L >> R;
    long long run_r = 0, run_l = 0, count = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        run_r = (x <= R) ? run_r + 1 : 0;
        run_l = (x <= L) ? run_l + 1 : 0;
        count += run_r - run_l;
    }
    cout << count << "\n";
    return 0;
}
