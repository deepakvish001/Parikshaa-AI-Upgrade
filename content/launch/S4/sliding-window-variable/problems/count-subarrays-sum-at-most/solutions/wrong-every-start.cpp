#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: from every start it adds days until the total passes S. With
// 10^5 days of 0 rain the total never passes S, so every start walks to the end: about
// n^2 / 2 = 5 * 10^9 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long S;
    cin >> n >> S;
    vector<long long> r(n);
    for (auto& x : r) cin >> x;
    long long good = 0;
    for (int l = 0; l < n; l++) {
        long long total = 0;
        for (int j = l; j < n; j++) {
            total += r[j];
            if (total > S) break;
            good++;
        }
    }
    cout << good << "\n";
    return 0;
}
