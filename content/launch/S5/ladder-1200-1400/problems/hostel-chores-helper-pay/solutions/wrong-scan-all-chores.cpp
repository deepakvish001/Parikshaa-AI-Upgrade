#include <bits/stdc++.h>
using namespace std;

// The right greedy (weakest helper first, best-paying chore he can do), but every helper scans
// all the chores to find it: about n * m = 1.6 * 10^9 checks.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> r(n), p(n), s(m);
    for (auto& x : r) cin >> x;
    for (auto& x : p) cin >> x;
    for (auto& x : s) cin >> x;
    sort(s.begin(), s.end());
    vector<char> taken(n, 0);
    long long total = 0;
    for (int strength : s) {
        int best = -1;
        for (int i = 0; i < n; i++)
            if (!taken[i] && r[i] <= strength && (best == -1 || p[i] > p[best])) best = i;
        if (best != -1) {
            taken[best] = 1;
            total += p[best];
        }
    }
    cout << total << "\n";
    return 0;
}
