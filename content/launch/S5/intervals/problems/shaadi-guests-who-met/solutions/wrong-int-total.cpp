#include <bits/stdc++.h>
using namespace std;

// Wrong: the running total is an int. With 8 * 10^4 guests who all meet, the total of
// the per-guest counts is about 6.4 * 10^9, far past 2147483647, and it wraps around.
int main() {
    int n;
    scanf("%d", &n);
    vector<int> a(n), b(n);
    for (int k = 0; k < n; k++) scanf("%d %d", &a[k], &b[k]);
    vector<int> starts(a), ends(b);
    sort(starts.begin(), starts.end());
    sort(ends.begin(), ends.end());
    int total = 0, bestGuest = 0, best = -1;
    for (int i = 0; i < n; i++) {
        int gone = upper_bound(ends.begin(), ends.end(), a[i]) - ends.begin();
        int later = n - (lower_bound(starts.begin(), starts.end(), b[i]) - starts.begin());
        int met = n - 1 - gone - later;
        total += met;
        if (met > best) { best = met; bestGuest = i + 1; }
    }
    printf("%d\n%d %d\n", total / 2, bestGuest, best);
    return 0;
}
