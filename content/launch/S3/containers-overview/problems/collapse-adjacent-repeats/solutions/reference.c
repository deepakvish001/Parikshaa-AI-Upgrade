#include <stdio.h>
#include <stdlib.h>

/* 2 parallel arrays hold the runs: val[r] and cnt[r], with r runs so far. */
int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *val = malloc(sizeof(int) * (size_t)n);
    int *cnt = malloc(sizeof(int) * (size_t)n);
    int r = 0;
    for (int i = 0; i < n; i++) {
        int v;
        if (scanf("%d", &v) != 1) return 0;
        if (r > 0 && val[r - 1] == v) {
            cnt[r - 1]++;
        } else {
            val[r] = v;
            cnt[r] = 1;
            r++;
        }
    }
    char *out = malloc((size_t)r * 10 + 4);
    size_t len = 0;
    for (int k = 0; k < r; k++) len += (size_t)sprintf(out + len, k + 1 < r ? "%d " : "%d\n", val[k]);
    for (int k = 0; k < r; k++) len += (size_t)sprintf(out + len, k + 1 < r ? "%d " : "%d\n", cnt[k]);
    fwrite(out, 1, len, stdout);
    free(out);
    free(val);
    free(cnt);
    return 0;
}
