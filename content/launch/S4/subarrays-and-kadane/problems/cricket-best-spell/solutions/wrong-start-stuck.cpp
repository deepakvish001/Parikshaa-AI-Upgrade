#include <bits/stdc++.h>
using namespace std;

// Mistake: on a fresh start it resets the total but forgets to move s. The total is right, but
// the printed first over is wherever the very first block began.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> v(n + 1);
    for (int i = 1; i <= n; i++) cin >> v[i];
    long long cur = v[1], best = v[1];
    int s = 1, bl = 1, br = 1;
    for (int i = 2; i <= n; i++) {
        if (cur < 0) {
            cur = v[i];  // s should become i here
        } else {
            cur += v[i];
        }
        if (cur > best) {
            best = cur; bl = s; br = i;
        }
    }
    cout << best << " " << bl << " " << br << "\n";
    return 0;
}
