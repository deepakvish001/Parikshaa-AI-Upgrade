#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the smallest finish time, or -1. */
long long finish_time(int n, const int* t, int k, int m) {
    if ((long long)k * m < n) return -1;
    long long low = 0, high = 0;
    for (int i = 0; i < n; i++) {
        if (t[i] > low) low = t[i];
        high += t[i];
    }
    while (low < high) {
        long long mid = (low + high) / 2;
        long long load = 0;
        int used = 1, people = 0;
        for (int i = 0; i < n; i++) {
            if (load + t[i] > mid || people == m) {
                used++;
                load = 0;
                people = 0;
            }
            load += t[i];
            people++;
        }
        if (used <= k) high = mid;
        else low = mid + 1;
    }
    return low;
}

int main(void) {
    int n, k, m;
    if (scanf("%d %d %d", &n, &k, &m) != 3) return 0;
    int* t = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &t[i]);
    printf("%lld\n", finish_time(n, t, k, m));
    free(t);
    return 0;
}
