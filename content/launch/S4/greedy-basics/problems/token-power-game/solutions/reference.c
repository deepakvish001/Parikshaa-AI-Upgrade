#include <stdio.h>
#include <stdlib.h>

static int cmp(const void *x, const void *y) {
    long long a = *(const long long *)x, b = *(const long long *)y;
    return (a > b) - (a < b);
}

int main(void) {
    int n;
    long long power;
    if (scanf("%d %lld", &n, &power) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    qsort(a, (size_t)n, sizeof(long long), cmp);
    int lo = 0, hi = n - 1, score = 0, best = 0;
    while (lo <= hi) {
        if (power >= a[lo]) {
            power -= a[lo++];
            score++;
            if (score > best) best = score;
        } else if (score > 0 && lo < hi) {
            power += a[hi--];
            score--;
        } else {
            break;
        }
    }
    printf("%d\n", best);
    free(a);
    return 0;
}
