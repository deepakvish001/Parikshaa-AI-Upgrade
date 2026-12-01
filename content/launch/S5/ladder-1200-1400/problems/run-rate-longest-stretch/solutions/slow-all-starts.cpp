#include <bits/stdc++.h>
using namespace std;

// Correct but slow: for every start, add the days one by one and remember the longest stretch whose
// sum reaches target * length. That is n^2 / 2 = 5 * 10^9 steps for n = 100000.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long target;
    cin >> n >> target;
    vector<long long> r(n);
    for (auto& v : r) cin >> v;
    int best = 0;
    for (int i = 0; i < n; i++) {
        long long s = 0;
        for (int j = i; j < n; j++) {
            s += r[j] - target;
            if (s >= 0 && j - i + 1 > best) best = j - i + 1;
        }
    }
    cout << best << "\n";
    return 0;
}
