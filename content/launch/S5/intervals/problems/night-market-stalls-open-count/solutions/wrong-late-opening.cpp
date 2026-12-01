#include <bits/stdc++.h>
using namespace std;

// Wrong: counts as opened only the stalls with l < p (lower_bound on the starts), so a
// stall that opens at exactly moment p is missed.
int main() {
    int n, q;
    scanf("%d %d", &n, &q);
    vector<int> starts(n), ends(n);
    for (int k = 0; k < n; k++) scanf("%d %d", &starts[k], &ends[k]);
    sort(starts.begin(), starts.end());
    sort(ends.begin(), ends.end());
    for (int k = 0; k < q; k++) {
        int p;
        scanf("%d", &p);
        int opened = lower_bound(starts.begin(), starts.end(), p) - starts.begin();
        int closed = upper_bound(ends.begin(), ends.end(), p) - ends.begin();
        printf("%d\n", opened - closed);
    }
    return 0;
}
