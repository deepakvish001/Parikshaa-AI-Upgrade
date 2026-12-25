#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_rest_down(const void* a, const void* b) {
    const int* x = (const int*)a;
    const int* y = (const int*)b;
    return y[0] - x[0];
}

/* Returns the latest minute to start mixing so that every dose is ready by minute D, or -1. */
long long latest_start(long long D, int n, const int* mix, const int* rest) {
    int* order = (int*)malloc(sizeof(int) * 2 * n);
    for (int i = 0; i < n; i++) {
        order[2 * i] = rest[i];
        order[2 * i + 1] = mix[i];
    }
    qsort(order, n, sizeof(int) * 2, by_rest_down);
    long long busy = 0, need = 0;
    for (int i = 0; i < n; i++) {
        busy += order[2 * i + 1];
        if (busy + order[2 * i] > need) need = busy + order[2 * i];
    }
    free(order);
    return D >= need ? D - need : -1;
}

int main(void) {
    int n;
    long long D;
    if (scanf("%d %lld", &n, &D) != 2) return 0;
    int* mix = (int*)malloc(sizeof(int) * n);
    int* rest = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) if (scanf("%d", &mix[i]) != 1) return 0;
    for (int i = 0; i < n; i++) if (scanf("%d", &rest[i]) != 1) return 0;
    printf("%lld\n", latest_start(D, n, mix, rest));
    return 0;
}
