#include <bits/stdc++.h>
using namespace std;

// Tries the right candidate starts, but for each one it adds the extra shift to the list and
// merges everything again from scratch: about 2n candidates times O(n) work each.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long T, D;
    cin >> n >> T >> D;
    vector<pair<long long, long long>> sh(n);
    for (auto& s : sh) cin >> s.first >> s.second;
    sort(sh.begin(), sh.end());
    vector<long long> cand = {0, T - D};
    for (auto& [a, b] : sh) {
        if (b <= T - D) cand.push_back(b);
        if (a - D >= 0) cand.push_back(a - D);
    }
    long long best = 0;
    for (long long x : cand) {
        long long cov = 0, curS = -1, curE = -1;
        bool used = false;
        auto addSeg = [&](long long a, long long b) {
            if (a > curE) {
                cov += curE - curS;
                curS = a;
                curE = b;
            } else if (b > curE) {
                curE = b;
            }
        };
        for (auto& [a, b] : sh) {
            if (!used && x <= a) {
                addSeg(x, x + D);
                used = true;
            }
            addSeg(a, b);
        }
        if (!used) addSeg(x, x + D);
        cov += curE - curS;
        best = max(best, cov);
    }
    cout << best << "\n";
    return 0;
}
