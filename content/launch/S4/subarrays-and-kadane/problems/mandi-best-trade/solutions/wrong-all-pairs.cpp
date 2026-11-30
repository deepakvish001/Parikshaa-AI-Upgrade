#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: tries every buy day with every later sell day. With
// n = 2 * 10^5 that is about 2 * 10^10 pairs.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> p(n);
    for (auto& x : p) cin >> x;
    long long best = 0;
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if (p[j] - p[i] > best) best = p[j] - p[i];
        }
    }
    cout << best << "\n";
    return 0;
}
