#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Every start of a block is tried (the sum of n is at most 5000), then 1 greedy walk for the subsequence. */
static int a[5000], b[5000];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char *out = malloc((size_t)t * 13 + 1);
    size_t len = 0;
    for (int tc = 0; tc < t; tc++) {
        int n, m;
        if (scanf("%d %d", &n, &m) != 2) return 0;
        for (int i = 0; i < n; i++)
            if (scanf("%d", &a[i]) != 1) return 0;
        for (int i = 0; i < m; i++)
            if (scanf("%d", &b[i]) != 1) return 0;
        int isSub = 0;
        for (int i = 0; i + m <= n && !isSub; i++) {
            int k = 0;
            while (k < m && a[i + k] == b[k]) k++;
            if (k == m) isSub = 1;
        }
        int j = 0;
        if (!isSub)
            for (int i = 0; i < n; i++)
                if (j < m && a[i] == b[j]) j++;
        const char *ans = isSub ? "SUBARRAY" : (j == m ? "SUBSEQUENCE" : "NEITHER");
        size_t k = strlen(ans);
        memcpy(out + len, ans, k);
        len += k;
        out[len++] = '\n';
    }
    out[len] = '\0';
    fputs(out, stdout);
    free(out);
    return 0;
}
