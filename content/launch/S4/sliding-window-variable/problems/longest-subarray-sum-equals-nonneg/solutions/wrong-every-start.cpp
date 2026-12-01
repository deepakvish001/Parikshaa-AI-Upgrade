#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: starts a new block at every day and walks right until the total passes S.
// When S is large the walk from every start covers about half the days: about 2 * 10^10 steps for
// 2 * 10^5 days.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long S;
    cin >> n >> S;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    int best = -1;
    for (int i = 0; i < n; i++) {
        long long s = 0;
        for (int j = i; j < n; j++) {
            s += a[j];
            if (s > S) break;
            if (s == S && j - i + 1 > best) best = j - i + 1;
        }
    }
    cout << best << '\n';
    return 0;
}
