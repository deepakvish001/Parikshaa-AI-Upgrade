#include <bits/stdc++.h>
using namespace std;

// Too slow: tests every pair i < j. Correct, but about 2 * 10^10 sums and divisions when
// n = 2 * 10^5, far beyond 1 second.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> s(n);
    for (auto &x : s) cin >> x;
    long long pairs = 0;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            if ((s[i] + s[j]) % k == 0) pairs++;
    cout << pairs << "\n";
    return 0;
}
