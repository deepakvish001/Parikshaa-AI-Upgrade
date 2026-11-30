#include <bits/stdc++.h>
using namespace std;

// Wrong: updates the longest run only when a run breaks on a loss day, and never checks
// the run that is still going when the loop ends, so a run that reaches the last day is lost.
int main() {
    int n;
    cin >> n;
    vector<long long> cost(n), earn(n);
    for (auto& x : cost) cin >> x;
    for (auto& x : earn) cin >> x;
    long long total = 0;
    int best = 0, longest = 0, run = 0;
    for (int i = 0; i < n; i++) {
        long long p = earn[i] - cost[i];
        total += p;
        if (p > earn[best] - cost[best]) best = i;
        if (p > 0) {
            run++;
        } else {
            if (run > longest) longest = run;
            run = 0;
        }
    }
    cout << total << ' ' << best + 1 << ' ' << longest << '\n';
    return 0;
}
