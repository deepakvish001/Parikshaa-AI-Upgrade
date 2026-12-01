#include <stdio.h>
#include <stdlib.h>

/* Greedy blocks; when a block closes, clear only the codes it used. */
static char seen[200001];
static int a[200000], len_[200000];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    /* at most 2 * 10^5 lengths of up to 6 digits plus the counts: 3 MB is plenty */
    char *out = malloc(3000000);
    size_t pos = 0;
    for (int tc = 0; tc < t; tc++) {
        int n;
        if (scanf("%d", &n) != 1) return 0;
        for (int i = 0; i < n; i++)
            if (scanf("%d", &a[i]) != 1) return 0;
        int k = 0, start = 0;
        for (int i = 0; i < n; i++) {
            if (seen[a[i]]) {
                for (int j = start; j < i; j++) seen[a[j]] = 0;
                len_[k++] = i - start;
                start = i;
            }
            seen[a[i]] = 1;
        }
        for (int j = start; j < n; j++) seen[a[j]] = 0;
        len_[k++] = n - start;
        pos += sprintf(out + pos, "%d\n", k);
        for (int b = 0; b < k; b++) pos += sprintf(out + pos, b + 1 < k ? "%d " : "%d\n", len_[b]);
    }
    fwrite(out, 1, pos, stdout);
    free(out);
    return 0;
}
