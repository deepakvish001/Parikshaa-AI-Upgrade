#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: for every start minute it adds the k rescued counts again from
// scratch. With n = 2 * 10^5 and k = 10^5 that is about 10^10 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> c(n);
    vector<int> t(n);
    for (auto& x : c) cin >> x;
    for (auto& x : t) cin >> x;
    long long base = 0;
    for (int i = 0; i < n; i++)
        if (t[i] == 0) base += c[i];
    long long best = 0;
    for (int s = 0; s + k <= n; s++) {
        long long gain = 0;
        for (int j = s; j < s + k; j++)
            if (t[j] == 1) gain += c[j];
        best = max(best, gain);
    }
    cout << base + best << "\n";
    return 0;
}
