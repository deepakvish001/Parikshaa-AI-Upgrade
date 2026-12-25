#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* low[i], high[i] is the allowed range of aircraft i, in order. */
long long least_movement(int n, const int* low, const int* high) {
    int bottom = low[0], top = high[0];
    long long power = 0;
    for (int i = 0; i < n; i++) {
        int l = low[i], r = high[i];
        if (l > top) {
            power += l - top;
            bottom = top = l;
        } else if (r < bottom) {
            power += bottom - r;
            bottom = top = r;
        } else {
            if (l > bottom) bottom = l;
            if (r < top) top = r;
        }
    }
    return power;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* low = (int*)malloc(n * sizeof(int));
    int* high = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &low[i], &high[i]);
    printf("%lld\n", least_movement(n, low, high));
    free(low);
    free(high);
    return 0;
}
