#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}
/* Return the total of three different players that is closest to target. The array may be reordered. */
long long closest_total(int* score, int n, long long target) {
    qsort(score, n, sizeof(int), by_value);
    long long best = (long long)score[0] + score[1] + score[2];
    for (int i = 0; i < n - 2; i++) {
        int lo = i + 1, hi = n - 1;
        while (lo < hi) {
            long long total = (long long)score[i] + score[lo] + score[hi];
            long long d = llabs(total - target), far = llabs(best - target);
            if (d < far || (d == far && total < best)) best = total;
            if (total < target) lo++;
            else hi--;
        }
    }
    return best;
}

int main(void) {
    int n;
    long long target;
    if (scanf("%d %lld", &n, &target) != 2) return 0;
    int* score = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &score[i]);
    printf("%lld\n", closest_total(score, n, target));
    free(score);
    return 0;
}
