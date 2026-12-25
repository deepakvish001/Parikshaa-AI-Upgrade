#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the number of friendly blocks. */
long long friendly_stretches(int n, const int* c) {
    int top = 2;
    for (int i = 0; i < n; i++)
        if (c[i] + 1 > top) top = c[i] + 1;
    int* mu = calloc(top, sizeof(int));
    int* cnt = calloc(top, sizeof(int));
    int* start = calloc(top + 1, sizeof(int));
    mu[1] = 1;
    for (int d = 1; d < top; d++) {
        for (int m = 2 * d; m < top; m += d) mu[m] -= mu[d];
        if (mu[d])
            for (int m = d; m < top; m += d) start[m + 1]++;
    }
    for (int m = 1; m <= top; m++) start[m] += start[m - 1];
    int* all = malloc(start[top] * sizeof(int));
    int* fill = malloc(top * sizeof(int));
    memcpy(fill, start, top * sizeof(int));
    for (int d = 1; d < top; d++)
        if (mu[d])
            for (int m = d; m < top; m += d) all[fill[m]++] = d;
    int left = 0;
    long long total = 0;
    for (int right = 0; right < n; right++) {
        int x = c[right];
        for (;;) {
            int coprime = 0;
            for (int i = start[x]; i < start[x + 1]; i++) coprime += mu[all[i]] * cnt[all[i]];
            if (coprime == 0) break;
            for (int i = start[c[left]]; i < start[c[left] + 1]; i++) cnt[all[i]]--;
            left++;
        }
        for (int i = start[x]; i < start[x + 1]; i++) cnt[all[i]]++;
        total += right - left + 1;
    }
    free(mu);
    free(cnt);
    free(start);
    free(all);
    free(fill);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* c = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &c[i]);
    printf("%lld\n", friendly_stretches(n, c));
    return 0;
}
