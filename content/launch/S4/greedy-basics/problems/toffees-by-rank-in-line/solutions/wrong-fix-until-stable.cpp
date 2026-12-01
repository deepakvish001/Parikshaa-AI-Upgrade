#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: start everyone at 1 and sweep the line again and again, fixing every
// broken rule, until a sweep changes nothing. A falling run of length L needs about L sweeps,
// so 10^5 children in falling order cost about 10^10 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> m(n);
    for (auto& x : m) cin >> x;
    vector<long long> c(n, 1);
    bool changed = true;
    while (changed) {
        changed = false;
        for (int i = 0; i < n; i++) {
            if (i > 0 && m[i] > m[i - 1] && c[i] <= c[i - 1]) { c[i] = c[i - 1] + 1; changed = true; }
            if (i + 1 < n && m[i] > m[i + 1] && c[i] <= c[i + 1]) { c[i] = c[i + 1] + 1; changed = true; }
        }
    }
    long long total = 0;
    for (long long x : c) total += x;
    cout << total << "\n";
    return 0;
}
