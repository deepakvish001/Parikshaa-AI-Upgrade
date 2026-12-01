#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every start day it walks every end day with a running sum.
// That is about n^2 / 2 steps, 2 * 10^10 for 2 * 10^5 days and a small k.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> p(n);
    for (int i = 0; i < n; i++) cin >> p[i];
    long long best = LLONG_MIN;
    for (int s = 0; s < n; s++) {
        long long run = 0;
        for (int e = s; e < n; e++) {
            run += p[e];
            if (e - s + 1 >= k && run > best) best = run;
        }
    }
    cout << best << '\n';
    return 0;
}
