#include <stdio.h>

static long long h[100000];
static int up[100000], down[100000];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &h[i]);
    /* up[i]: strict climbs ending at i; down[i]: strict drops starting at i. */
    up[0] = 0;
    for (int i = 1; i < n; i++) up[i] = (h[i] > h[i - 1]) ? up[i - 1] + 1 : 0;
    down[n - 1] = 0;
    for (int i = n - 2; i >= 0; i--) down[i] = (h[i] > h[i + 1]) ? down[i + 1] + 1 : 0;
    int best = 0;
    for (int i = 0; i < n; i++) {
        if (up[i] > 0 && down[i] > 0) { /* a peak */
            int length = up[i] + down[i] + 1;
            if (length > best) best = length;
        }
    }
    printf("%d\n", best);
    return 0;
}
