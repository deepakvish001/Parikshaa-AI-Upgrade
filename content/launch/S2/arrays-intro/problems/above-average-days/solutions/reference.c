#include <stdio.h>

static int a[50000];

/* Loop 1 adds every day. Loop 2 compares each day with the average without dividing:
   a[i] >= total / n is the same as a[i] * n >= total, and it needs no decimals. */
int count_at_or_above(const int *a, int n) {
    long long total = 0;
    int count = 0;
    for (int i = 0; i < n; i++) total += a[i];
    for (int i = 0; i < n; i++) {
        if ((long long)a[i] * n >= total) count++;
    }
    return count;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%d\n", count_at_or_above(a, n));
    return 0;
}
