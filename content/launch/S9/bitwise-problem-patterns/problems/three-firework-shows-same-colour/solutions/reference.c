#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[i] is the colour code of rocket i (0-indexed). Returns the number of ways. */
long long count_shows(int n, int k, const int* a) {
    int total = 0;
    for (int i = 0; i < n; i++) total ^= a[i];
    int now = 0, behind = 0;
    long long ready = 0, ways = 0;
    for (int j = 0; j < n - 1; j++) {
        now ^= a[j];
        if (j >= k) {
            behind ^= a[j - k];
            if (behind == total) ready++;
        }
        if (now == 0) ways += ready;
    }
    return ways;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* a = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", count_shows(n, k, a));
    free(a);
    return 0;
}
