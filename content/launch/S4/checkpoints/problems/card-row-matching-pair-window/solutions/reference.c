#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long at_most(const int* c, int n, long long limit) {
    if (limit < 0) return 0;
    int* cnt = (int*)calloc(100001, sizeof(int));
    long long score = 0, total = 0;
    int left = 0;
    for (int right = 0; right < n; right++) {
        score += cnt[c[right]];
        cnt[c[right]]++;
        while (score > limit) {
            cnt[c[left]]--;
            score -= cnt[c[left]];
            left++;
        }
        total += right - left + 1;
    }
    free(cnt);
    return total;
}

/* Count the blocks whose number of equal pairs is between lo and hi. */
long long count_balanced_blocks(long long lo, long long hi, const int* c, int n) {
    return at_most(c, n, hi) - at_most(c, n, lo - 1);
}

int main(void) {
    int n;
    long long lo, hi;
    if (scanf("%d %lld %lld", &n, &lo, &hi) != 3) return 0;
    int* c = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &c[i]);
    printf("%lld\n", count_balanced_blocks(lo, hi, c, n));
    free(c);
    return 0;
}
