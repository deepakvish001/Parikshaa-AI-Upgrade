#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: tries d = 1, 2, 3, ... and stops at the first d that fails.
// Each try counts the cows over all n stalls, so it is O(n * answer): with 5 * 10^4 stalls
// and an answer near 10^8 that is far more than 10^12 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, c;
    cin >> n >> c;
    vector<long long> x(n);
    for (auto& v : x) cin >> v;
    sort(x.begin(), x.end());
    long long d = 0;
    while (true) {
        long long next = d + 1;
        int placed = 1;
        long long last = x[0];
        for (int i = 1; i < n; i++) {
            if (x[i] - last >= next) {
                placed++;
                last = x[i];
            }
        }
        if (placed < c) break;
        d = next;
    }
    cout << d << '\n';
    return 0;
}
