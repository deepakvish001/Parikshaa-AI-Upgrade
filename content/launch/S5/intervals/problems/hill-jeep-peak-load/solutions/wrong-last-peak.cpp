#include <bits/stdc++.h>
using namespace std;

// Wrong: updates the first peak stretch on load >= best, so when the largest load comes
// back later it reports the LAST stretch with it instead of the first one.
int main() {
    int n, L;
    scanf("%d %d", &n, &L);
    vector<long long> diff(L + 1, 0);
    for (int k = 0; k < n; k++) {
        int c, a, b;
        scanf("%d %d %d", &c, &a, &b);
        diff[a] += c;
        diff[b] -= c;
    }
    long long load = 0, best = -1;
    int first = -1, times = 0;
    for (int s = 0; s < L; s++) {
        load += diff[s];
        if (load >= best) {
            if (load == best) times++; else times = 1;
            best = load;
            first = s;
        }
    }
    printf("%lld %d %d\n", best, first, times);
    return 0;
}
