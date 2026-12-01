#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    long long x;
    if (scanf("%d %lld", &n, &x) != 2) return 0;
    long long *w = malloc(sizeof(long long) * (size_t)n);
    long long total = 0;
    for (int i = 0; i < n; i++) {
        scanf("%lld", &w[i]);
        total += w[i];
    }
    /* The middle block left behind holds total - x tonnes; keep it as long as possible. */
    long long target = total - x;
    if (target < 0) {
        printf("-1\n");
        free(w);
        return 0;
    }
    int keep = -1, left = 0;
    long long cur = 0;
    for (int right = 0; right < n; right++) {
        cur += w[right];
        while (cur > target) {
            cur -= w[left];
            left++;
        }
        if (cur == target && right - left + 1 > keep) keep = right - left + 1;
    }
    printf("%d\n", keep >= 0 ? n - keep : -1);
    free(w);
    return 0;
}
