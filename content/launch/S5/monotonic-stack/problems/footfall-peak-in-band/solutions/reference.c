#include <stdio.h>
#include <stdlib.h>

/* Each stretch is counted at its LEFTMOST busiest day. For day i that is every stretch that starts after
   left[i] (the previous day with footfall >= f[i]) and ends before right[i] (the next day with footfall > f[i]).
   The count reaches 5 * 10^9 and the total 5 * 10^15: long long. */
void steady_stretches(const int *f, int n, int lo, int hi, long long *cnt, long long *total) {
    int *left = malloc(sizeof(int) * n), *right = malloc(sizeof(int) * n), *st = malloc(sizeof(int) * n);
    int top = 0;
    for (int i = 0; i < n; i++) {
        while (top > 0 && f[st[top - 1]] < f[i]) top--;
        left[i] = top == 0 ? -1 : st[top - 1];
        st[top++] = i;
    }
    top = 0;
    for (int i = n - 1; i >= 0; i--) {
        while (top > 0 && f[st[top - 1]] <= f[i]) top--;
        right[i] = top == 0 ? n : st[top - 1];
        st[top++] = i;
    }
    *cnt = 0;
    *total = 0;
    for (int i = 0; i < n; i++) {
        long long ways = (long long)(i - left[i]) * (right[i] - i);
        if (lo <= f[i] && f[i] <= hi) {
            *cnt += ways;
            *total += ways * f[i];
        }
    }
    free(left); free(right); free(st);
}

int main(void) {
    int n, lo, hi;
    if (scanf("%d %d %d", &n, &lo, &hi) != 3) return 0;
    int *f = malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &f[i]);
    long long cnt, total;
    steady_stretches(f, n, lo, hi, &cnt, &total);
    printf("%lld %lld\n", cnt, total);
    free(f);
    return 0;
}
