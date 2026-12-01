#include <bits/stdc++.h>
using namespace std;

// Bug: when a round leaves the window it is taken out of the set, but its points are not subtracted
// from the running total, so the total keeps every round ever added.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> p(n);
    for (auto &x : p) cin >> x;
    unordered_set<long long> seen;
    int l = 0;
    long long s = 0, best = 0;
    for (int r = 0; r < n; r++) {
        while (seen.count(p[r])) {
            seen.erase(p[l]);
            l++;
        }
        seen.insert(p[r]);
        s += p[r];
        best = max(best, s);
    }
    cout << best << '\n';
    return 0;
}
