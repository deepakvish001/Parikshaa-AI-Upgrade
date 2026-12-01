#include <bits/stdc++.h>
using namespace std;

// Slow: after every report, sorts all reports so far and merges them from scratch.
// Correct, but about n^2 log n / 2 steps: for 2 * 10^4 reports, several billion.
int main() {
    int n;
    scanf("%d", &n);
    vector<pair<int, int>> reps, s;
    for (int k = 0; k < n; k++) {
        int l, r;
        scanf("%d %d", &l, &r);
        reps.push_back({l, r});
        s = reps;
        sort(s.begin(), s.end());
        long long total = 0;
        int count = 0, cl = s[0].first, cr = s[0].second;
        for (size_t j = 1; j < s.size(); j++) {
            if (s[j].first <= cr) cr = max(cr, s[j].second);
            else { total += cr - cl; count++; cl = s[j].first; cr = s[j].second; }
        }
        total += cr - cl;
        count++;
        printf("%d %lld\n", count, total);
    }
    return 0;
}
