#include <bits/stdc++.h>
using namespace std;

// Correct but slow: like a selection sort, it scans all waiting orders for the best next one (the
// smallest t / w) every time. That is about n^2 / 2 = 5 * 10^9 compares for n = 100000.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> t(n), w(n);
    for (auto& v : t) cin >> v;
    for (auto& v : w) cin >> v;
    vector<char> done(n, 0);
    long long clock = 0, total = 0;
    for (int step = 0; step < n; step++) {
        int best = -1;
        for (int i = 0; i < n; i++)
            if (!done[i] && (best == -1 || t[i] * w[best] < t[best] * w[i])) best = i;
        done[best] = 1;
        clock += t[best];
        total += w[best] * clock;
    }
    cout << total << "\n";
    return 0;
}
