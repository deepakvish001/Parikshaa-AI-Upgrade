#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long total_turns(int n, const int* a) {
    int low = a[0], high = a[0];
    for (int i = 0; i < n; i++) {
        if (a[i] < low) low = a[i];
        if (a[i] > high) high = a[i];
    }
    long long lengths = (long long)n * (n + 1) * (n + 2) / 6, far = 0;
    int* seen = (int*)malloc((2 * n + 1) * sizeof(int));
    for (int t = low; t < high; t++) {
        memset(seen, 0, (2 * n + 1) * sizeof(int));
        int at = n;
        long long below = 0, above = 0, dist = 0;
        seen[at] = 1;
        for (int i = 0; i < n; i++) {
            int here = seen[at];
            if (a[i] > t) {
                dist += below + here - above;
                below += here;
                at++;
                above -= seen[at];
            } else {
                dist += above + here - below;
                above += here;
                at--;
                below -= seen[at];
            }
            seen[at]++;
            far += dist;
        }
    }
    free(seen);
    return ((high - low) * lengths - far) / 2 % 1000000007LL;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", total_turns(n, a));
    free(a);
    return 0;
}
