#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: tries every start shop and walks up to n shops clockwise from it.
// That is n^2 steps, 4 * 10^10 for 2 * 10^5 shops.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> v(n);
    for (int i = 0; i < n; i++) cin >> v[i];
    long long best = LLONG_MIN;
    for (int s = 0; s < n; s++) {
        long long run = 0;
        int j = s;
        for (int len = 1; len <= n; len++) {
            run += v[j];
            if (run > best) best = run;
            j++;
            if (j == n) j = 0;
        }
    }
    cout << best << '\n';
    return 0;
}
