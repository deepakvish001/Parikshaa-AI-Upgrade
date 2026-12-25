#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* c[i] is the bit mask of crate i. Returns the number of good runs. */
long long count_runs(int n, const int* c, int b, int k) {
    int have[30] = {0}, last[30];
    for (int j = 0; j < 30; j++) last[j] = -1;
    int low = 0;
    long long good = 0;
    for (int r = 0; r < n; r++) {
        int over = 0;
        for (int j = 0; j < b; j++) {
            if (c[r] >> j & 1) {
                have[j]++;
                last[j] = r;
                if (have[j] > k) over = 1;
            }
        }
        while (over) {
            int gone = c[low++];
            over = 0;
            for (int j = 0; j < b; j++) {
                have[j] -= gone >> j & 1;
                if (have[j] > k) over = 1;
            }
        }
        int high = r;
        for (int j = 0; j < b; j++)
            if (last[j] < high) high = last[j];
        if (high >= low) good += high - low + 1;
    }
    return good;
}

int main(void) {
    int n, b, k;
    if (scanf("%d %d %d", &n, &b, &k) != 3) return 0;
    int* c = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &c[i]);
    printf("%lld\n", count_runs(n, c, b, k));
    free(c);
    return 0;
}
