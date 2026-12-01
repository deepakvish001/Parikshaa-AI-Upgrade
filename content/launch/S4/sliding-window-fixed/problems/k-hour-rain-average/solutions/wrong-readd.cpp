#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: every window is added again from scratch. With n = 2 * 10^5
// and k = 10^5 that is about 10^5 windows of 10^5 readings, 10^10 additions.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long t;
    cin >> n >> k >> t;
    vector<long long> r(n);
    for (auto& x : r) cin >> x;
    int heavy = 0;
    for (int s = 0; s + k <= n; s++) {
        long long total = 0;
        for (int j = s; j < s + k; j++) total += r[j];
        if (total >= t * k) heavy++;
    }
    cout << heavy << "\n";
    return 0;
}
